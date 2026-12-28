import { z } from "zod";

const MS_PER_DAY = 86_400_000;

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

const pad = (value: number, width: number): string =>
    String(value).padStart(width, "0");

const toEpochDay = (iso: string): number | null => {
    const match = ISO_DATE.exec(iso);
    if (!match) return null;
    const [, y, m, d] = match.map(Number);
    if (y === undefined || m === undefined || d === undefined) return null;
    const ms = Date.UTC(y, m - 1, d);
    const back = new Date(ms);
    const valid =
        back.getUTCFullYear() === y &&
        back.getUTCMonth() === m - 1 &&
        back.getUTCDate() === d;
    return valid ? ms / MS_PER_DAY : null;
};

export const isoDateSchema = z
    .string()
    .refine((value) => toEpochDay(value) !== null, "Not a calendar date");

export type IsoDate = z.infer<typeof isoDateSchema>;

export const epochDay = (iso: IsoDate): number => {
    const day = toEpochDay(iso);
    if (day === null) throw new RangeError(`Not a calendar date: ${iso}`);
    return day;
};

export const isoFromEpochDay = (day: number): IsoDate => {
    const date = new Date(day * MS_PER_DAY);
    return `${pad(date.getUTCFullYear(), 4)}-${pad(date.getUTCMonth() + 1, 2)}-${pad(date.getUTCDate(), 2)}`;
};

export const addDays = (iso: IsoDate, days: number): IsoDate =>
    isoFromEpochDay(epochDay(iso) + days);

export const daysBetween = (from: IsoDate, to: IsoDate): number =>
    epochDay(to) - epochDay(from);

export const localToday = (now: Date = new Date()): IsoDate =>
    `${pad(now.getFullYear(), 4)}-${pad(now.getMonth() + 1, 2)}-${pad(now.getDate(), 2)}`;
