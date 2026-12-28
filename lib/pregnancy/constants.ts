export const DAYS_PER_WEEK = 7;

export const PREGNANCY_LENGTH_DAYS = 280;

export const CONCEPTION_TO_DUE_DAYS = 266;

export const TRACKER_LAST_WEEK = 42;

export const EMBRYO_AGES_DAYS = [3, 5, 6] as const;

export const week = (weeks: number, days = 0): number =>
    weeks * DAYS_PER_WEEK + days;

export type TrimesterStarts = { second: number; third: number };

export type RedatingRule = { upToDays: number; thresholdDays: number };

export const ACOG_TRIMESTER_STARTS: TrimesterStarts = {
    second: week(14),
    third: week(28),
};

export const TERM_STARTS = {
    earlyTerm: week(37),
    fullTerm: week(39),
    lateTerm: week(41),
    postTerm: week(42),
} as const;

export const ACOG_REDATING_RULES: readonly RedatingRule[] = [
    { upToDays: week(8, 6), thresholdDays: 5 },
    { upToDays: week(13, 6), thresholdDays: 7 },
    { upToDays: week(15, 6), thresholdDays: 7 },
    { upToDays: week(21, 6), thresholdDays: 10 },
    { upToDays: week(27, 6), thresholdDays: 14 },
    { upToDays: Number.POSITIVE_INFINITY, thresholdDays: 21 },
];
