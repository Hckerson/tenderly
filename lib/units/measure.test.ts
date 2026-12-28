import { describe, expect, it } from "vitest";
import {
    formatLength,
    formatTemperature,
    formatWeight,
    inches,
    ounces,
    pounds,
} from "./measure";

describe("lengths", () => {
    it("round-trips source inches in imperial", () => {
        expect(
            formatLength({ min: inches(3), qualifier: "about" }, "imperial"),
        ).toBe("About 3 in");
        expect(
            formatLength(
                { min: inches(15), max: inches(17), qualifier: "about" },
                "imperial",
            ),
        ).toBe("About 15 in to 17 in");
        expect(
            formatLength(
                { min: inches(1 / 25), qualifier: "about" },
                "imperial",
            ),
        ).toBe("About 0.04 in");
    });

    it("shows centimetres in metric", () => {
        expect(
            formatLength({ min: inches(1), qualifier: "nearly" }, "metric"),
        ).toBe("Nearly 2.5 cm");
        expect(
            formatLength({ min: inches(12), qualifier: "about" }, "metric"),
        ).toBe("About 30 cm");
    });
});

describe("weights", () => {
    it("shows ounces, then pounds and ounces, in imperial", () => {
        expect(
            formatWeight({ min: ounces(9), qualifier: "about" }, "imperial"),
        ).toBe("About 9 oz");
        expect(
            formatWeight({ min: pounds(1.5), qualifier: "about" }, "imperial"),
        ).toBe("About 1 lb 8 oz");
        expect(
            formatWeight(
                { min: pounds(6, 2), max: pounds(9, 2), qualifier: "exact" },
                "imperial",
            ),
        ).toBe("6 lb 2 oz to 9 lb 2 oz");
        expect(
            formatWeight(
                { min: ounces(1 / 8), qualifier: "lessThan" },
                "imperial",
            ),
        ).toBe("Less than 0.13 oz");
    });

    it("shows grams, then kilograms, in metric", () => {
        expect(
            formatWeight({ min: ounces(9), qualifier: "about" }, "metric"),
        ).toBe("About 255 g");
        expect(
            formatWeight(
                { min: pounds(4), max: pounds(4.5), qualifier: "about" },
                "metric",
            ),
        ).toBe("About 1.8 kg to 2 kg");
    });
});

describe("temperatures", () => {
    it("formats the fever threshold in both systems", () => {
        expect(formatTemperature(38, "imperial")).toBe("100.4°F");
        expect(formatTemperature(38, "metric")).toBe("38°C");
    });
});
