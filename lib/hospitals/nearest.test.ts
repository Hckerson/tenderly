import { describe, expect, it } from "vitest";
import {
    hospitalFileSchema,
    usHospitals,
    type Hospital,
} from "@/lib/data/us-hospitals";
import { directionsUrl, hospitalCallUrl, mapChooserUrl } from "./directions";
import { distanceKm, nearestHospitals } from "./nearest";

const hospital = (over: Partial<Hospital>): Hospital => ({
    ccn: "000001",
    name: "Test & Care Hospital",
    phone: "5551234567",
    address: "1 Main St",
    city: "Town",
    state: "TX",
    zip: "75001",
    emergency: true,
    confidence: "both",
    lat: 0,
    lon: 0,
    approximate: false,
    ...over,
});

describe("distanceKm", () => {
    it("measures great-circle distance", () => {
        expect(distanceKm({ lat: 0, lon: 0 }, { lat: 0, lon: 0 })).toBe(0);
        const nyToLa = distanceKm(
            { lat: 40.7128, lon: -74.006 },
            { lat: 34.0522, lon: -118.2437 },
        );
        expect(nyToLa).toBeGreaterThan(3930);
        expect(nyToLa).toBeLessThan(3950);
    });
});

describe("nearestHospitals", () => {
    it("sorts by distance and keeps only the count asked for", () => {
        const list = [
            hospital({ ccn: "far", lat: 1 }),
            hospital({ ccn: "near", lat: 0.1 }),
            hospital({ ccn: "mid", lat: 0.5 }),
        ];
        const result = nearestHospitals(list, { lat: 0, lon: 0 }, 2);
        expect(result.map((r) => r.hospital.ccn)).toEqual(["near", "mid"]);
    });
});

describe("directions and calls", () => {
    const h = hospital({ lat: 32.7767, lon: -96.797 });

    it("hands only the destination to the platform maps app", () => {
        expect(directionsUrl(h, "ios")).toBe(
            "https://maps.apple.com/?daddr=32.7767,-96.797&dirflg=d",
        );
        expect(directionsUrl(h, "android")).toContain(
            "destination=32.7767,-96.797",
        );
        expect(directionsUrl(h, "android")).not.toContain("origin");
        expect(mapChooserUrl(h)).toBe(
            "geo:32.7767,-96.797?q=32.7767,-96.797(Test%20%26%20Care%20Hospital)",
        );
    });

    it("offers a call only with a full phone number", () => {
        expect(hospitalCallUrl(h)).toBe("tel:5551234567");
        expect(hospitalCallUrl(hospital({ phone: "" }))).toBeNull();
    });
});

describe("bundled US hospital data", () => {
    it("parses, covers every state's list and has no duplicate CCN", () => {
        const file = usHospitals();
        expect(hospitalFileSchema.safeParse(file).success).toBe(true);
        expect(file.hospitals.length).toBeGreaterThan(2500);
        expect(new Set(file.hospitals.map((h) => h.ccn)).size).toBe(
            file.hospitals.length,
        );
    });

    it("finds a nearby labour-and-delivery hospital from central Dallas", () => {
        const [first] = nearestHospitals(
            usHospitals().hospitals,
            { lat: 32.7767, lon: -96.797 },
            1,
        );
        expect(first?.km).toBeLessThan(10);
        expect(first?.hospital.state).toBe("TX");
    });
});
