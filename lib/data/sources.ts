export type ContentSource = {
    name: string;
    url: string;
    checkedOn: string;
};

export const SOURCES = {
    owhStages: {
        name: "Office on Women's Health: Stages of pregnancy",
        url: "https://www.womenshealth.gov/pregnancy/youre-pregnant-now-what/stages-pregnancy",
        checkedOn: "2026-12-27",
    },
    cdcFolicAcid: {
        name: "CDC: Folic acid",
        url: "https://www.cdc.gov/folic-acid/about/index.html",
        checkedOn: "2026-12-27",
    },
    cdcAlcohol: {
        name: "CDC: Alcohol use during pregnancy",
        url: "https://www.cdc.gov/fasd/prevention/index.html",
        checkedOn: "2026-12-27",
    },
    cdcVaccines: {
        name: "CDC: Vaccines during pregnancy",
        url: "https://www.cdc.gov/vaccines-pregnancy/recommended-vaccines/index.html",
        checkedOn: "2026-12-27",
    },
} as const satisfies Record<string, ContentSource>;

export type SourceKey = keyof typeof SOURCES;
