import { describe, expect, it } from "vitest";
import { MILESTONES } from "@/lib/data/milestones";
import { SOURCES } from "@/lib/data/sources";
import { MARKET_PACKS } from "@/lib/market/packs";
import { TRIMESTER_CONTENT } from "@/lib/data/trimester-tips";
import { addDays } from "./calendar";
import {
    dailyTipFor,
    milestoneFor,
    nextMilestoneAfter,
    weekView,
} from "./week-view";

const DUE = "2026-10-08";
const LMP = "2026-01-01";
const US = MARKET_PACKS.us;

describe("weekView", () => {
    it("reads week, trimester and countdown for a date", () => {
        const view = weekView(US, DUE, addDays(LMP, 20 * 7 + 3));
        expect(view.week).toBe(20);
        expect(view.trimester).toBe(2);
        expect(view.daysToGo).toBe(137);
        expect(view.milestone?.week).toBe(20);
        expect(view.nextMilestone?.week).toBe(24);
    });

    it("formats the milestone size in the pack's units", () => {
        const on = addDays(LMP, 20 * 7);
        expect(weekView(US, DUE, on).size).toEqual({
            length: "About 6 in",
            weight: "About 9 oz",
        });
        expect(weekView(MARKET_PACKS.intl, DUE, on).size).toEqual({
            length: "About 15 cm",
            weight: "About 255 g",
        });
        expect(weekView(US, DUE, addDays(LMP, 14)).size).toBeNull();
    });

    it("has no milestone before week 4 and none after the last", () => {
        expect(weekView(US, DUE, addDays(LMP, 14)).milestone).toBeNull();
        expect(weekView(US, DUE, DUE).nextMilestone).toBeNull();
    });

    it("clamps the week to the tracker range and never counts below zero days", () => {
        const late = weekView(US, DUE, addDays(DUE, 30));
        expect(late.week).toBe(42);
        expect(late.daysToGo).toBe(0);
        expect(late.term).toBe("postTerm");
    });

    it("renders every week from 1 to 42 with content and a tip", () => {
        for (let w = 1; w <= 42; w += 1) {
            const view = weekView(US, DUE, addDays(LMP, w * 7));
            expect(view.content.tips.length).toBeGreaterThan(0);
            expect(view.dailyTip.text.length).toBeGreaterThan(0);
        }
    });
});

describe("milestones", () => {
    it("are in ascending week order and cite a known source", () => {
        const weeks = MILESTONES.map((m) => m.week);
        expect(weeks).toEqual([...weeks].sort((a, b) => a - b));
        for (const m of MILESTONES) expect(SOURCES[m.source]).toBeDefined();
    });

    it("pick the latest milestone reached and the next one ahead", () => {
        expect(milestoneFor(13)?.week).toBe(12);
        expect(nextMilestoneAfter(13)?.week).toBe(16);
    });
});

describe("tips", () => {
    it("every tip has a unique id within its trimester and a known source", () => {
        for (const { tips } of Object.values(TRIMESTER_CONTENT)) {
            expect(new Set(tips.map((t) => t.id)).size).toBe(tips.length);
            for (const tip of tips) expect(SOURCES[tip.source]).toBeDefined();
        }
    });

    it("rotate the daily tip day by day", () => {
        const tips = TRIMESTER_CONTENT[1].tips;
        const first = dailyTipFor(tips, "2026-02-01");
        const next = dailyTipFor(tips, "2026-02-02");
        expect(first.id).not.toBe(next.id);
        expect(dailyTipFor(tips, addDays("2026-02-01", tips.length)).id).toBe(
            first.id,
        );
    });
});
