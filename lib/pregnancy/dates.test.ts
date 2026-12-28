import { describe, expect, it } from "vitest";
import { ACOG_REDATING_RULES, ACOG_TRIMESTER_STARTS, week } from "./constants";
import {
    datePregnancy,
    dueDateFromLmp,
    dueDateFromRetrieval,
    dueDateFromTransfer,
    dueDateFromUltrasound,
    gestationalAge,
    redatingThreshold,
    termCategory,
    trimester,
} from "./dates";

describe("due date", () => {
    it("adds 280 days to the last menstrual period", () => {
        expect(dueDateFromLmp("2026-01-01")).toBe("2026-10-08");
        expect(dueDateFromLmp("2027-06-15")).toBe("2028-03-21");
    });

    it("dates IVF by embryo age at transfer", () => {
        expect(dueDateFromTransfer("2026-01-20", 5)).toBe("2026-10-08");
        expect(dueDateFromTransfer("2026-01-18", 3)).toBe("2026-10-08");
        expect(dueDateFromTransfer("2026-01-21", 6)).toBe("2026-10-08");
        expect(dueDateFromRetrieval("2026-01-15")).toBe("2026-10-08");
    });

    it("dates from an ultrasound age", () => {
        expect(dueDateFromUltrasound("2026-03-01", week(8, 3))).toBe(
            "2026-10-08",
        );
    });
});

describe("gestational age", () => {
    it("is 0w0d on the LMP and 40w0d on the due date", () => {
        expect(gestationalAge("2026-10-08", "2026-01-01")).toEqual({
            totalDays: 0,
            weeks: 0,
            days: 0,
        });
        expect(gestationalAge("2026-10-08", "2026-10-08").weeks).toBe(40);
    });

    it("splits weeks and days", () => {
        expect(gestationalAge("2026-10-08", "2026-03-13")).toEqual({
            totalDays: 71,
            weeks: 10,
            days: 1,
        });
    });
});

describe("ACOG redating thresholds", () => {
    it.each([
        [week(8, 6), 5],
        [week(9), 7],
        [week(13, 6), 7],
        [week(14), 7],
        [week(15, 6), 7],
        [week(16), 10],
        [week(21, 6), 10],
        [week(22), 14],
        [week(27, 6), 14],
        [week(28), 21],
        [week(40), 21],
    ])("at %i days the threshold is %i", (days, threshold) => {
        expect(redatingThreshold(days, ACOG_REDATING_RULES)).toBe(threshold);
    });
});

describe("datePregnancy", () => {
    const lmp = "2026-01-01";
    const scanAt = (gaByLmp: number): string =>
        new Date(Date.UTC(2026, 0, 1 + gaByLmp)).toISOString().slice(0, 10);

    it("keeps the LMP date when there is no scan", () => {
        expect(datePregnancy({ lmp }, ACOG_REDATING_RULES)).toEqual({
            dueDate: "2026-10-08",
            source: "lmp",
            differenceDays: null,
        });
    });

    it("keeps the LMP date at exactly the threshold", () => {
        const at = week(8);
        const result = datePregnancy(
            {
                lmp,
                ultrasound: {
                    scanDate: scanAt(at),
                    gestationalDaysAtScan: at - 5,
                },
            },
            ACOG_REDATING_RULES,
        );
        expect(result.source).toBe("lmp");
        expect(result.differenceDays).toBe(5);
    });

    it("redates past the threshold", () => {
        const at = week(8);
        const result = datePregnancy(
            {
                lmp,
                ultrasound: {
                    scanDate: scanAt(at),
                    gestationalDaysAtScan: at - 6,
                },
            },
            ACOG_REDATING_RULES,
        );
        expect(result).toEqual({
            dueDate: "2026-10-14",
            source: "ultrasound",
            differenceDays: 6,
        });
    });

    it("uses the wider band later in pregnancy", () => {
        const at = week(20);
        const keep = datePregnancy(
            {
                lmp,
                ultrasound: {
                    scanDate: scanAt(at),
                    gestationalDaysAtScan: at + 10,
                },
            },
            ACOG_REDATING_RULES,
        );
        const redate = datePregnancy(
            {
                lmp,
                ultrasound: {
                    scanDate: scanAt(at),
                    gestationalDaysAtScan: at + 11,
                },
            },
            ACOG_REDATING_RULES,
        );
        expect(keep.source).toBe("lmp");
        expect(redate.source).toBe("ultrasound");
    });
});

describe("trimester and term", () => {
    it("splits trimesters at 14w0d and 28w0d", () => {
        expect(trimester(week(13, 6), ACOG_TRIMESTER_STARTS)).toBe(1);
        expect(trimester(week(14), ACOG_TRIMESTER_STARTS)).toBe(2);
        expect(trimester(week(27, 6), ACOG_TRIMESTER_STARTS)).toBe(2);
        expect(trimester(week(28), ACOG_TRIMESTER_STARTS)).toBe(3);
    });

    it("names ACOG term categories", () => {
        expect(termCategory(week(36, 6))).toBe("preterm");
        expect(termCategory(week(37))).toBe("earlyTerm");
        expect(termCategory(week(39))).toBe("fullTerm");
        expect(termCategory(week(41))).toBe("lateTerm");
        expect(termCategory(week(42))).toBe("postTerm");
    });
});
