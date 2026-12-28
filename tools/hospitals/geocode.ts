import { parseCsv } from "./csv.ts";
import type { HospitalDraft } from "./select.ts";

export const CENSUS_BATCH_URL =
    "https://geocoding.geo.census.gov/geocoder/locations/addressbatch";

const quote = (value: string): string => `"${value.replace(/"/g, '""')}"`;

export const batchCsv = (hospitals: readonly HospitalDraft[]): string =>
    hospitals
        .map((h) =>
            [h.ccn, h.address, h.city, h.state, h.zip].map(quote).join(","),
        )
        .join("\n");

export const parseBatchResult = (
    text: string,
): Map<string, { lat: number; lon: number }> => {
    const points = new Map<string, { lat: number; lon: number }>();
    for (const [id, , match, , , lonLat] of parseCsv(text)) {
        if (!id || match !== "Match" || !lonLat) continue;
        const [lon, lat] = lonLat.split(",").map(Number);
        if (
            lat !== undefined &&
            lon !== undefined &&
            Number.isFinite(lat) &&
            Number.isFinite(lon)
        ) {
            points.set(id, { lat, lon });
        }
    }
    return points;
};

export const geocodeMissing = async (
    hospitals: readonly HospitalDraft[],
): Promise<Map<string, { lat: number; lon: number }>> => {
    const missing = hospitals.filter((h) => h.lat === null);
    if (missing.length === 0) return new Map();
    const form = new FormData();
    form.set("benchmark", "Public_AR_Current");
    form.set(
        "addressFile",
        new Blob([batchCsv(missing)], { type: "text/csv" }),
        "addresses.csv",
    );
    const response = await fetch(CENSUS_BATCH_URL, {
        method: "POST",
        body: form,
        headers: { "User-Agent": "hospital-data-build/1.0" },
    });
    if (!response.ok)
        throw new Error(`Census geocoder answered ${response.status}`);
    return parseBatchResult(await response.text());
};
