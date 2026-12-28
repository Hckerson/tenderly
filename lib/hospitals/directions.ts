import type { Hospital } from "@/lib/data/us-hospitals";

export type MapsPlatform = "ios" | "android";

const coords = (hospital: Hospital): string =>
    `${hospital.lat},${hospital.lon}`;

export const directionsUrl = (
    hospital: Hospital,
    platform: MapsPlatform,
): string =>
    platform === "ios"
        ? `https://maps.apple.com/?daddr=${coords(hospital)}&dirflg=d`
        : `https://www.google.com/maps/dir/?api=1&destination=${coords(hospital)}&travelmode=driving&dir_action=navigate`;

export const mapChooserUrl = (hospital: Hospital): string =>
    `geo:${coords(hospital)}?q=${coords(hospital)}(${encodeURIComponent(hospital.name)})`;

export const hospitalCallUrl = (hospital: Hospital): string | null =>
    hospital.phone.length >= 10 ? `tel:${hospital.phone}` : null;
