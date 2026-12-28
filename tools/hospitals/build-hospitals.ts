import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { csvRecords } from "./csv.ts";
import { geocodeMissing } from "./geocode.ts";
import { selectHospitals, type PosRow } from "./select.ts";
import { centroidFor, fetchZipCentroids } from "./zip-centroids.ts";

const POS_URL =
    "https://data.cms.gov/data-api/v1/dataset/8ba0f9b4-9493-4aa0-9f82-44ea9468d1b5/data";
const METASTORE =
    "https://data.cms.gov/provider-data/api/1/metastore/schemas/dataset/items";
const POS_COLUMNS =
    "PRVDR_NUM,FAC_NAME,PRVDR_CTGRY_SBTYP_CD,PGM_TRMNTN_CD,OB_SRVC_CD,PHNE_NUM,ST_ADR,CITY_NAME,STATE_CD,ZIP_CD";
const PAGE = 5000;
const OUT = join("lib", "data", "us-hospitals.json");
const HEADERS = { "User-Agent": "hospital-data-build/1.0" };

const json = async (url: string): Promise<unknown> => {
    const response = await fetch(url, { headers: HEADERS });
    if (!response.ok) throw new Error(`${url} answered ${response.status}`);
    return response.json();
};

const fetchPos = async (): Promise<PosRow[]> => {
    const rows: PosRow[] = [];
    for (let offset = 0; ; offset += PAGE) {
        const page = (await json(
            `${POS_URL}?size=${PAGE}&offset=${offset}&column=${POS_COLUMNS}&filter%5BPRVDR_CTGRY_CD%5D=01`,
        )) as PosRow[];
        rows.push(...page);
        if (page.length < PAGE) return rows;
    }
};

const fetchDataset = async (
    id: string,
): Promise<{ modified: string; rows: Record<string, string>[] }> => {
    const meta = (await json(`${METASTORE}/${id}`)) as {
        modified: string;
        distribution: { downloadURL: string }[];
    };
    const url = meta.distribution[0]?.downloadURL;
    if (!url) throw new Error(`${id} has no download`);
    const response = await fetch(url, { headers: HEADERS });
    if (!response.ok) throw new Error(`${url} answered ${response.status}`);
    return { modified: meta.modified, rows: csvRecords(await response.text()) };
};

const build = async (): Promise<void> => {
    const pos = await fetchPos();
    const hgi = await fetchDataset("xubh-q36u");
    const geocoded = await fetchDataset("hbf-map");
    const drafts = selectHospitals({
        pos,
        hgi: hgi.rows,
        geocoded: geocoded.rows,
    });
    const census = await geocodeMissing(drafts);
    const firstPass = drafts.map((h) => ({
        ...h,
        ...(h.lat === null ? census.get(h.ccn) : {}),
    }));
    const posByCcn = new Map(pos.map((row) => [row.PRVDR_NUM, row]));
    const retry = firstPass
        .filter((h) => h.lat === null)
        .flatMap((h) => {
            const row = posByCcn.get(h.ccn);
            return row
                ? [
                      {
                          ...h,
                          address: row.ST_ADR,
                          city: row.CITY_NAME,
                          zip: row.ZIP_CD.slice(0, 5),
                      },
                  ]
                : [];
        });
    const second = await geocodeMissing(retry);
    const centroids = await fetchZipCentroids(HEADERS);
    const hospitals = firstPass
        .map((h) => ({ ...h, ...(h.lat === null ? second.get(h.ccn) : {}) }))
        .map((h) => {
            const centre =
                h.lat === null ? centroidFor(h.zip, centroids) : undefined;
            return centre ? { ...h, ...centre, approximate: true } : h;
        })
        .filter(
            (h): h is typeof h & { lat: number; lon: number } =>
                h.lat !== null && h.lon !== null,
        )
        .map((h) => ({
            ...h,
            lat: Number(h.lat.toFixed(5)),
            lon: Number(h.lon.toFixed(5)),
        }));
    writeFileSync(
        OUT,
        `${JSON.stringify({ dataDate: hgi.modified, builtOn: new Date().toISOString().slice(0, 10), hospitals })}\n`,
    );
    const placed = new Set(hospitals.map((h) => h.ccn));
    for (const h of firstPass.filter((d) => !placed.has(d.ccn))) {
        process.stdout.write(
            `unplaced ${h.ccn} ${h.confidence} ${h.name}, ${h.address}, ${h.city} ${h.state} ${h.zip}\n`,
        );
    }
    process.stdout.write(
        `${hospitals.length} of ${drafts.length} hospitals written (${hospitals.filter((h) => h.approximate).length} placed at their ZIP centre, ${drafts.length - hospitals.length} unplaced)\n`,
    );
};

if (process.argv[1]?.endsWith("build-hospitals.ts")) await build();
