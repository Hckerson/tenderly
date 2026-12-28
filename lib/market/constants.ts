export const MARKET_CODES = ["us", "intl"] as const;

export type MarketCode = (typeof MARKET_CODES)[number];

export const FALLBACK_MARKET: MarketCode = "intl";

export const MARKET_BY_REGION: Readonly<Record<string, MarketCode>> = {
    US: "us",
    PR: "us",
    GU: "us",
    VI: "us",
    AS: "us",
    MP: "us",
};

export const IMPERIAL_REGIONS = ["US", "LR", "MM"] as const;

export const MARKET_STORAGE_KEY = "market-override";
