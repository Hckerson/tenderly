import { MILESTONES, type Milestone } from "@/lib/data/milestones";
import {
    TRIMESTER_CONTENT,
    type Tip,
    type TrimesterContent,
} from "@/lib/data/trimester-tips";
import type { MarketPack } from "@/lib/market/packs";
import { formatLength, formatWeight } from "@/lib/units/measure";
import { daysBetween, epochDay, type IsoDate } from "./calendar";
import { TRACKER_LAST_WEEK } from "./constants";
import {
    gestationalAge,
    termCategory,
    trimester,
    type GestationalAge,
    type TermCategory,
    type Trimester,
} from "./dates";

export type WeekView = {
    age: GestationalAge;
    week: number;
    trimester: Trimester;
    term: TermCategory;
    daysToGo: number;
    milestone: Milestone | null;
    size: { length: string; weight: string | null } | null;
    nextMilestone: Milestone | null;
    content: TrimesterContent;
    dailyTip: Tip;
};

export const milestoneFor = (week: number): Milestone | null =>
    MILESTONES.filter((m) => m.week <= week).at(-1) ?? null;

export const nextMilestoneAfter = (week: number): Milestone | null =>
    MILESTONES.find((m) => m.week > week) ?? null;

export const dailyTipFor = (tips: readonly Tip[], on: IsoDate): Tip => {
    const tip = tips[epochDay(on) % tips.length];
    if (!tip) throw new RangeError("A trimester has no tips");
    return tip;
};

export const weekView = (
    pack: MarketPack,
    dueDate: IsoDate,
    on: IsoDate,
): WeekView => {
    const age = gestationalAge(dueDate, on);
    const week = Math.min(Math.max(age.weeks, 0), TRACKER_LAST_WEEK);
    const stage = trimester(age.totalDays, pack.trimesterStarts);
    const milestone = milestoneFor(week);
    const content = TRIMESTER_CONTENT[stage];
    return {
        age,
        week,
        trimester: stage,
        term: termCategory(age.totalDays),
        daysToGo: Math.max(daysBetween(on, dueDate), 0),
        milestone,
        size: milestone
            ? {
                  length: formatLength(milestone.length, pack.units),
                  weight: milestone.weight
                      ? formatWeight(milestone.weight, pack.units)
                      : null,
              }
            : null,
        nextMilestone: nextMilestoneAfter(week),
        content,
        dailyTip: dailyTipFor(content.tips, on),
    };
};
