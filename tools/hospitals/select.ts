export type PosRow = {
    PRVDR_NUM: string;
    FAC_NAME: string;
    PRVDR_CTGRY_SBTYP_CD: string;
    PGM_TRMNTN_CD: string;
    OB_SRVC_CD: string;
    PHNE_NUM: string;
    ST_ADR: string;
    CITY_NAME: string;
    STATE_CD: string;
    ZIP_CD: string;
};

export type Confidence = "both" | "obstetric" | "birthingFriendly";

export type HospitalDraft = {
    ccn: string;
    name: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    emergency: boolean;
    confidence: Confidence;
    lat: number | null;
    lon: number | null;
    approximate: boolean;
};

const ACUTE_SUBTYPES = new Set(["01", "11"]);
const OBSTETRIC_CODES = new Set(["1", "2", "3"]);

export const normalize = (value: string): string =>
    value
        .toUpperCase()
        .replace(/[^A-Z0-9]+/g, " ")
        .trim();

const zip5 = (zip: string): string => zip.slice(0, 5);

export const coordinateKey = (name: string, zip: string): string =>
    `${normalize(name)}|${zip5(zip)}`;

export const obstetricCcns = (pos: readonly PosRow[]): Set<string> =>
    new Set(
        pos
            .filter(
                (row) =>
                    row.PGM_TRMNTN_CD === "00" &&
                    ACUTE_SUBTYPES.has(row.PRVDR_CTGRY_SBTYP_CD) &&
                    OBSTETRIC_CODES.has(row.OB_SRVC_CD),
            )
            .map((row) => row.PRVDR_NUM),
    );

export const selectHospitals = (input: {
    pos: readonly PosRow[];
    hgi: readonly Record<string, string>[];
    geocoded: readonly Record<string, string>[];
}): HospitalDraft[] => {
    const obstetric = obstetricCcns(input.pos);
    const posByCcn = new Map(input.pos.map((row) => [row.PRVDR_NUM, row]));
    const hgiByCcn = new Map(
        input.hgi.map((row) => [row["Facility ID"] ?? "", row]),
    );
    const friendly = new Set(
        input.hgi
            .filter(
                (row) =>
                    row["Meets criteria for birthing friendly designation"] ===
                    "Y",
            )
            .map((row) => row["Facility ID"] ?? ""),
    );
    const coordinates = new Map(
        input.geocoded.map((row) => [
            coordinateKey(row["name"] ?? "", row["zip"] ?? ""),
            { lat: Number(row["lat"]), lon: Number(row["lon"]) },
        ]),
    );
    const ccns = [...new Set([...obstetric, ...friendly])].sort();
    return ccns.flatMap((ccn): HospitalDraft[] => {
        const hgi = hgiByCcn.get(ccn);
        const pos = posByCcn.get(ccn);
        const name = hgi?.["Facility Name"] ?? pos?.FAC_NAME ?? "";
        const zip = hgi?.["ZIP Code"] ?? pos?.ZIP_CD ?? "";
        if (!name || !zip) return [];
        const point = coordinates.get(coordinateKey(name, zip));
        return [
            {
                ccn,
                name,
                phone: (
                    hgi?.["Telephone Number"] ??
                    pos?.PHNE_NUM ??
                    ""
                ).replace(/\D/g, ""),
                address: hgi?.["Address"] ?? pos?.ST_ADR ?? "",
                city: hgi?.["City/Town"] ?? pos?.CITY_NAME ?? "",
                state: hgi?.["State"] ?? pos?.STATE_CD ?? "",
                zip: zip5(zip),
                emergency: hgi?.["Emergency Services"] === "Yes",
                confidence:
                    obstetric.has(ccn) && friendly.has(ccn)
                        ? "both"
                        : obstetric.has(ccn)
                          ? "obstetric"
                          : "birthingFriendly",
                lat: point?.lat ?? null,
                lon: point?.lon ?? null,
                approximate: false,
            },
        ];
    });
};
