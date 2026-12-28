import { z } from "zod";
import {
    IMPERIAL_REGIONS,
    FALLBACK_MARKET,
    MARKET_BY_REGION,
    MARKET_CODES,
    type MarketCode,
} from "./constants";
import { MARKET_PACKS, type MarketPack } from "./packs";

export const marketCodeSchema = z.enum(MARKET_CODES);

const REGION_SUBTAG = /^(?:[A-Za-z]{2}|\d{3})$/;

export const regionFromLocale = (locale: string): string | null => {
    const [, ...subtags] = locale.split(/[-_]/);
    const region = subtags.find((tag) => REGION_SUBTAG.test(tag));
    return region ? region.toUpperCase() : null;
};

export const marketForRegion = (region: string | null): MarketCode =>
    (region === null ? undefined : MARKET_BY_REGION[region]) ?? FALLBACK_MARKET;

export const resolveMarket = (input: {
    locale: string;
    override?: MarketCode | undefined;
}): MarketPack => {
    const region = regionFromLocale(input.locale);
    const pack = MARKET_PACKS[input.override ?? marketForRegion(region)];
    if (pack.code !== FALLBACK_MARKET) return pack;
    const imperial = IMPERIAL_REGIONS.some((code) => code === region);
    return { ...pack, units: imperial ? "imperial" : "metric" };
};

export const deviceLocale = (): string =>
    Intl.DateTimeFormat().resolvedOptions().locale;
