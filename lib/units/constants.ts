export const UNIT_SYSTEMS = ["metric", "imperial"] as const;

export type UnitSystem = (typeof UNIT_SYSTEMS)[number];

export const CM_PER_INCH = 2.54;

export const GRAMS_PER_OUNCE = 28.349523125;

export const OUNCES_PER_POUND = 16;

export const GRAMS_PER_KILOGRAM = 1000;

export const QUALIFIERS = {
    exact: "",
    about: "About",
    nearly: "Nearly",
    lessThan: "Less than",
} as const;

export type Qualifier = keyof typeof QUALIFIERS;

export const UNIT_LABELS = {
    cm: "cm",
    inch: "in",
    gram: "g",
    kilogram: "kg",
    ounce: "oz",
    pound: "lb",
    celsius: "°C",
    fahrenheit: "°F",
} as const;
