import { addDays, daysBetween, type IsoDate } from "./calendar";
import {
    CONCEPTION_TO_DUE_DAYS,
    DAYS_PER_WEEK,
    type EMBRYO_AGES_DAYS,
    PREGNANCY_LENGTH_DAYS,
    TERM_STARTS,
    type RedatingRule,
    type TrimesterStarts,
} from "./constants";

export type EmbryoAge = (typeof EMBRYO_AGES_DAYS)[number];

export type Trimester = 1 | 2 | 3;

export type TermCategory =
    "preterm" | "earlyTerm" | "fullTerm" | "lateTerm" | "postTerm";

export type GestationalAge = {
    totalDays: number;
    weeks: number;
    days: number;
};

export type DatingSource = "lmp" | "ultrasound";

export type DatedPregnancy = {
    dueDate: IsoDate;
    source: DatingSource;
    differenceDays: number | null;
};

export const dueDateFromLmp = (lmp: IsoDate): IsoDate =>
    addDays(lmp, PREGNANCY_LENGTH_DAYS);

export const dueDateFromTransfer = (
    transfer: IsoDate,
    embryoAge: EmbryoAge,
): IsoDate => addDays(transfer, CONCEPTION_TO_DUE_DAYS - embryoAge);

export const dueDateFromRetrieval = (retrieval: IsoDate): IsoDate =>
    addDays(retrieval, CONCEPTION_TO_DUE_DAYS);

export const dueDateFromUltrasound = (
    scanDate: IsoDate,
    gestationalDaysAtScan: number,
): IsoDate => addDays(scanDate, PREGNANCY_LENGTH_DAYS - gestationalDaysAtScan);

export const gestationalAge = (
    dueDate: IsoDate,
    on: IsoDate,
): GestationalAge => {
    const totalDays = PREGNANCY_LENGTH_DAYS - daysBetween(on, dueDate);
    const weeks = Math.floor(totalDays / DAYS_PER_WEEK);
    return { totalDays, weeks, days: totalDays - weeks * DAYS_PER_WEEK };
};

export const redatingThreshold = (
    gestationalDaysByLmp: number,
    rules: readonly RedatingRule[],
): number => {
    const rule = rules.find(({ upToDays }) => gestationalDaysByLmp <= upToDays);
    return rule?.thresholdDays ?? 0;
};

export const datePregnancy = (
    input: {
        lmp: IsoDate;
        ultrasound?: { scanDate: IsoDate; gestationalDaysAtScan: number };
    },
    rules: readonly RedatingRule[],
): DatedPregnancy => {
    const lmpDue = dueDateFromLmp(input.lmp);
    if (!input.ultrasound) {
        return { dueDate: lmpDue, source: "lmp", differenceDays: null };
    }
    const { scanDate, gestationalDaysAtScan } = input.ultrasound;
    const byLmp = gestationalAge(lmpDue, scanDate).totalDays;
    const differenceDays = Math.abs(byLmp - gestationalDaysAtScan);
    const redate = differenceDays > redatingThreshold(byLmp, rules);
    return redate
        ? {
              dueDate: dueDateFromUltrasound(scanDate, gestationalDaysAtScan),
              source: "ultrasound",
              differenceDays,
          }
        : { dueDate: lmpDue, source: "lmp", differenceDays };
};

export const trimester = (
    totalDays: number,
    starts: TrimesterStarts,
): Trimester => {
    if (totalDays >= starts.third) return 3;
    if (totalDays >= starts.second) return 2;
    return 1;
};

export const termCategory = (totalDays: number): TermCategory => {
    if (totalDays >= TERM_STARTS.postTerm) return "postTerm";
    if (totalDays >= TERM_STARTS.lateTerm) return "lateTerm";
    if (totalDays >= TERM_STARTS.fullTerm) return "fullTerm";
    if (totalDays >= TERM_STARTS.earlyTerm) return "earlyTerm";
    return "preterm";
};
