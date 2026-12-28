import type { Trimester } from "@/lib/pregnancy/dates";
import type { SourceKey } from "./sources";

export type Tip = { id: string; text: string; source: SourceKey };

export type TrimesterContent = {
    changes: readonly string[];
    tips: readonly Tip[];
};

const ALL_TRIMESTERS: readonly Tip[] = [
    {
        id: "no-alcohol",
        text: "There is no known safe amount of alcohol during pregnancy.",
        source: "cdcAlcohol",
    },
    {
        id: "flu-vaccine",
        text: "A flu vaccine is recommended during flu season, in any trimester.",
        source: "cdcVaccines",
    },
];

export const TRIMESTER_CONTENT: Record<Trimester, TrimesterContent> = {
    1: {
        changes: [
            "Extreme tiredness",
            "Tender, swollen breasts",
            "Upset stomach with or without throwing up",
            "Cravings or distaste for certain foods",
            "Mood swings",
            "Needing to pass urine more often",
            "Heartburn",
        ],
        tips: [
            {
                id: "folic-acid",
                text: "Take 400 micrograms of folic acid every day.",
                source: "cdcFolicAcid",
            },
            {
                id: "small-meals",
                text: "Going to bed earlier or eating frequent, small meals can help with early symptoms.",
                source: "owhStages",
            },
            ...ALL_TRIMESTERS,
        ],
    },
    2: {
        changes: [
            "Nausea and fatigue often ease",
            "Back, abdomen, groin or thigh aches",
            "Stretch marks",
            "Darker skin around the nipples or a line below the belly button",
            "Swelling of the ankles, fingers and face",
        ],
        tips: [
            {
                id: "first-movements",
                text: "Around week 20 you might feel slight fluttering as your baby moves.",
                source: "owhStages",
            },
            ...ALL_TRIMESTERS,
        ],
    },
    3: {
        changes: [
            "Shortness of breath",
            "Heartburn",
            "Trouble sleeping",
            "The baby dropping lower in your abdomen",
            "Contractions, which can be real or false labour",
        ],
        tips: [
            {
                id: "tdap",
                text: "A Tdap vaccine is recommended between weeks 27 and 36 of each pregnancy.",
                source: "cdcVaccines",
            },
            {
                id: "colostrum",
                text: "Tender breasts may leak a watery pre-milk called colostrum.",
                source: "owhStages",
            },
            ...ALL_TRIMESTERS,
        ],
    },
};
