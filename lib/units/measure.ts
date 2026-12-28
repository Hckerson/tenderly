import {
    CM_PER_INCH,
    GRAMS_PER_KILOGRAM,
    GRAMS_PER_OUNCE,
    OUNCES_PER_POUND,
    QUALIFIERS,
    UNIT_LABELS,
    type Qualifier,
    type UnitSystem,
} from "./constants";

export type Measure = { min: number; max?: number; qualifier: Qualifier };

export const inches = (value: number): number => value * CM_PER_INCH;

export const ounces = (value: number): number => value * GRAMS_PER_OUNCE;

export const pounds = (value: number, extraOunces = 0): number =>
    ounces(value * OUNCES_PER_POUND + extraOunces);

const trim = (value: number, places: number): string =>
    String(Number(value.toFixed(places)));

const lengthText = (cm: number, system: UnitSystem): string =>
    system === "imperial"
        ? `${trim(cm / CM_PER_INCH, cm < CM_PER_INCH ? 2 : 1)} ${UNIT_LABELS.inch}`
        : `${trim(cm, cm < 10 ? 1 : 0)} ${UNIT_LABELS.cm}`;

const weightText = (grams: number, system: UnitSystem): string => {
    if (system === "metric") {
        return grams < GRAMS_PER_KILOGRAM
            ? `${trim(grams, grams < 10 ? 1 : 0)} ${UNIT_LABELS.gram}`
            : `${trim(grams / GRAMS_PER_KILOGRAM, 1)} ${UNIT_LABELS.kilogram}`;
    }
    const totalOunces = grams / GRAMS_PER_OUNCE;
    if (totalOunces < OUNCES_PER_POUND) {
        return `${trim(totalOunces, totalOunces < 1 ? 2 : 0)} ${UNIT_LABELS.ounce}`;
    }
    const rounded = Math.round(totalOunces);
    const lb = Math.floor(rounded / OUNCES_PER_POUND);
    const oz = rounded - lb * OUNCES_PER_POUND;
    return oz === 0
        ? `${lb} ${UNIT_LABELS.pound}`
        : `${lb} ${UNIT_LABELS.pound} ${oz} ${UNIT_LABELS.ounce}`;
};

const withQualifier = (qualifier: Qualifier, text: string): string =>
    qualifier === "exact" ? text : `${QUALIFIERS[qualifier]} ${text}`;

const range = (measure: Measure, format: (value: number) => string): string =>
    withQualifier(
        measure.qualifier,
        measure.max === undefined
            ? format(measure.min)
            : `${format(measure.min)} to ${format(measure.max)}`,
    );

export const formatLength = (measure: Measure, system: UnitSystem): string =>
    range(measure, (cm) => lengthText(cm, system));

export const formatWeight = (measure: Measure, system: UnitSystem): string =>
    range(measure, (grams) => weightText(grams, system));

export const formatTemperature = (
    celsius: number,
    system: UnitSystem,
): string =>
    system === "imperial"
        ? `${trim((celsius * 9) / 5 + 32, 1)}${UNIT_LABELS.fahrenheit}`
        : `${trim(celsius, 1)}${UNIT_LABELS.celsius}`;
