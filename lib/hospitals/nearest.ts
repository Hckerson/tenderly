import type { Hospital } from "@/lib/data/us-hospitals";

export type Point = { lat: number; lon: number };

export type HospitalDistance = { hospital: Hospital; km: number };

const EARTH_RADIUS_KM = 6371.0088;

const radians = (degrees: number): number => (degrees * Math.PI) / 180;

export const distanceKm = (a: Point, b: Point): number => {
    const dLat = radians(b.lat - a.lat);
    const dLon = radians(b.lon - a.lon);
    const h =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(radians(a.lat)) *
            Math.cos(radians(b.lat)) *
            Math.sin(dLon / 2) ** 2;
    return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
};

export const nearestHospitals = (
    hospitals: readonly Hospital[],
    from: Point,
    count: number,
): HospitalDistance[] =>
    hospitals
        .map((hospital) => ({ hospital, km: distanceKm(from, hospital) }))
        .sort((a, b) => a.km - b.km)
        .slice(0, count);
