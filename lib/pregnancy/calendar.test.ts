import { describe, expect, it } from "vitest";
import {
    addDays,
    daysBetween,
    epochDay,
    isoDateSchema,
    isoFromEpochDay,
    localToday,
} from "./calendar";

describe("calendar", () => {
    it("accepts real calendar dates only", () => {
        expect(isoDateSchema.safeParse("2028-02-29").success).toBe(true);
        expect(isoDateSchema.safeParse("2027-02-29").success).toBe(false);
        expect(isoDateSchema.safeParse("2027-13-01").success).toBe(false);
        expect(isoDateSchema.safeParse("27-01-01").success).toBe(false);
    });

    it("round-trips through epoch days", () => {
        expect(isoFromEpochDay(epochDay("2026-12-27"))).toBe("2026-12-27");
        expect(epochDay("1970-01-02")).toBe(1);
    });

    it("adds days across months, years and leap days", () => {
        expect(addDays("2027-12-31", 1)).toBe("2028-01-01");
        expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
        expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
    });

    it("counts days between dates", () => {
        expect(daysBetween("2026-01-01", "2026-12-31")).toBe(364);
        expect(daysBetween("2026-12-31", "2026-01-01")).toBe(-364);
    });

    it("throws on a date that is not real", () => {
        expect(() => epochDay("2027-02-30")).toThrow(RangeError);
    });

    it("reads today in local time", () => {
        expect(localToday(new Date(2026, 11, 27, 23, 59))).toBe("2026-12-27");
    });
});
