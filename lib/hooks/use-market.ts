import { useMemo } from "react";
import { STORAGE_IDS } from "@/lib/constants";
import { MARKET_STORAGE_KEY } from "@/lib/market/constants";
import type { MarketPack } from "@/lib/market/packs";
import {
    deviceLocale,
    marketCodeSchema,
    resolveMarket,
} from "@/lib/market/resolve";
import { readJson } from "@/lib/storage/kv";

export const useMarket = (locale: string = deviceLocale()): MarketPack =>
    useMemo(
        () =>
            resolveMarket({
                locale,
                override: readJson(
                    STORAGE_IDS.preferences,
                    MARKET_STORAGE_KEY,
                    marketCodeSchema,
                ),
            }),
        [locale],
    );
