import {
    ACOG_REDATING_RULES,
    ACOG_TRIMESTER_STARTS,
    type RedatingRule,
    type TrimesterStarts,
} from "@/lib/pregnancy/constants";
import type { UnitSystem } from "@/lib/units/constants";
import type { MarketCode } from "./constants";

export type EmergencyRole = "emergency" | "crisis" | "maternalMentalHealth";

export type EmergencyLine = {
    id: string;
    role: EmergencyRole;
    number: string;
    sms: boolean;
};

export type FacilitySource = "cms-us" | null;

export type MarketPack = {
    code: MarketCode;
    units: UnitSystem;
    emergencyLines: readonly EmergencyLine[];
    trimesterStarts: TrimesterStarts;
    redatingRules: readonly RedatingRule[];
    facilitySource: FacilitySource;
};

export const MARKET_PACKS: Record<MarketCode, MarketPack> = {
    us: {
        code: "us",
        units: "imperial",
        emergencyLines: [
            { id: "us-911", role: "emergency", number: "911", sms: false },
            { id: "us-988", role: "crisis", number: "988", sms: true },
            {
                id: "us-maternal-hotline",
                role: "maternalMentalHealth",
                number: "18338526262",
                sms: true,
            },
        ],
        trimesterStarts: ACOG_TRIMESTER_STARTS,
        redatingRules: ACOG_REDATING_RULES,
        facilitySource: "cms-us",
    },
    intl: {
        code: "intl",
        units: "metric",
        emergencyLines: [
            { id: "intl-112", role: "emergency", number: "112", sms: false },
        ],
        trimesterStarts: ACOG_TRIMESTER_STARTS,
        redatingRules: ACOG_REDATING_RULES,
        facilitySource: null,
    },
};
