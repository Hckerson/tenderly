import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const ZCTA_URL =
    "https://www2.census.gov/geo/docs/maps-data/data/gazetteer/2025_Gazetteer/2025_Gaz_zcta_national.zip";

export const parseGazetteer = (
    text: string,
): Map<string, { lat: number; lon: number }> => {
    const [header, ...lines] = text
        .split(/\r?\n/)
        .filter((line) => line.trim() !== "");
    if (!header) return new Map();
    const delimiter = header.includes("|") ? "|" : "\t";
    const names = header.split(delimiter).map((name) => name.trim());
    const at = (name: string): number => names.indexOf(name);
    const [zip, lat, lon] = [at("GEOID"), at("INTPTLAT"), at("INTPTLONG")];
    const points = new Map<string, { lat: number; lon: number }>();
    for (const line of lines) {
        const cells = line.split(delimiter).map((cell) => cell.trim());
        const point = { lat: Number(cells[lat]), lon: Number(cells[lon]) };
        const key = cells[zip];
        if (key && Number.isFinite(point.lat) && Number.isFinite(point.lon))
            points.set(key, point);
    }
    return points;
};

export const fetchZipCentroids = async (
    headers: Record<string, string>,
): Promise<Map<string, { lat: number; lon: number }>> => {
    const response = await fetch(ZCTA_URL, { headers });
    if (!response.ok)
        throw new Error(`${ZCTA_URL} answered ${response.status}`);
    const file = join(mkdtempSync(join(tmpdir(), "zcta-")), "zcta.zip");
    writeFileSync(file, Buffer.from(await response.arrayBuffer()));
    return parseGazetteer(
        execFileSync("unzip", ["-p", file], {
            encoding: "utf8",
            maxBuffer: 64 * 1024 * 1024,
        }),
    );
};

export const centroidFor = (
    zip: string,
    centroids: ReadonlyMap<string, { lat: number; lon: number }>,
): { lat: number; lon: number } | undefined => {
    const exact = centroids.get(zip);
    if (exact) return exact;
    const prefix = zip.slice(0, 3);
    const target = Number(zip);
    let best:
        { distance: number; point: { lat: number; lon: number } } | undefined;
    for (const [candidate, point] of centroids) {
        if (!candidate.startsWith(prefix)) continue;
        const distance = Math.abs(Number(candidate) - target);
        if (!best || distance < best.distance) best = { distance, point };
    }
    return best?.point;
};
