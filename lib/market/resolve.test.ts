import { describe, expect, it } from "vitest";
import { marketForRegion, regionFromLocale, resolveMarket } from "./resolve";

describe("regionFromLocale", () => {
    it("reads the region subtag from common locale shapes", () => {
        expect(regionFromLocale("en-US")).toBe("US");
        expect(regionFromLocale("en_NG")).toBe("NG");
        expect(regionFromLocale("zh-Hant-TW")).toBe("TW");
        expect(regionFromLocale("es-419")).toBe("419");
    });

    it("returns null when the locale has no region", () => {
        expect(regionFromLocale("en")).toBeNull();
        expect(regionFromLocale("")).toBeNull();
    });
});

describe("resolveMarket", () => {
    it("maps US regions and territories to the US pack", () => {
        expect(marketForRegion("US")).toBe("us");
        expect(marketForRegion("PR")).toBe("us");
        expect(
            resolveMarket({ locale: "en-US" }).emergencyLines[0]?.number,
        ).toBe("911");
    });

    it("falls back to the international pack with 112 elsewhere", () => {
        const pack = resolveMarket({ locale: "en-NG" });
        expect(pack.code).toBe("intl");
        expect(pack.units).toBe("metric");
        expect(pack.emergencyLines.map((line) => line.number)).toEqual(["112"]);
        expect(pack.facilitySource).toBeNull();
    });

    it("keeps imperial units for imperial regions outside the US pack", () => {
        expect(resolveMarket({ locale: "en-LR" }).units).toBe("imperial");
    });

    it("lets a saved override win over the device region", () => {
        expect(resolveMarket({ locale: "en-GB", override: "us" }).code).toBe(
            "us",
        );
        expect(resolveMarket({ locale: "en-US", override: "intl" }).code).toBe(
            "intl",
        );
    });
});
