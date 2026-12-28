import { FEVER_THRESHOLD_CELSIUS } from "@/lib/emergency/constants";

export type WarningSign = {
    id: string;
    text: string;
    temperatureCelsius?: number;
    when: "any" | "pregnancy" | "postpartum";
};

export const WARNING_SIGNS_INTRO = {
    act: "Seek medical care immediately if you experience any of these signs.",
    why: "They can be a sign of a life-threatening condition.",
    unsure: "If you feel like something just isn't right, or you aren't sure if it's serious, talk to your health care provider.",
    tell: "Be sure to tell them if you are pregnant or were pregnant within the last year.",
} as const;

export const WARNING_SIGNS: readonly WarningSign[] = [
    {
        id: "headache",
        text: "Headache that won't go away or gets worse over time",
        when: "any",
    },
    { id: "dizziness", text: "Dizziness or fainting", when: "any" },
    { id: "vision", text: "Changes in your vision", when: "any" },
    {
        id: "fever",
        text: "Fever of {temperature} or higher",
        temperatureCelsius: FEVER_THRESHOLD_CELSIUS,
        when: "any",
    },
    {
        id: "swelling",
        text: "Extreme swelling of your hands or face",
        when: "any",
    },
    {
        id: "harm-thoughts",
        text: "Thoughts about harming yourself or your baby",
        when: "any",
    },
    { id: "breathing", text: "Trouble breathing", when: "any" },
    { id: "chest", text: "Chest pain or fast-beating heart", when: "any" },
    { id: "nausea", text: "Severe nausea and throwing up", when: "any" },
    {
        id: "belly-pain",
        text: "Severe belly pain that doesn't go away",
        when: "any",
    },
    {
        id: "movement",
        text: "Baby's movement stopping or slowing during pregnancy",
        when: "pregnancy",
    },
    {
        id: "bleeding-pregnancy",
        text: "Vaginal bleeding or fluid leaking during pregnancy",
        when: "pregnancy",
    },
    {
        id: "bleeding-postpartum",
        text: "Vaginal bleeding or discharge after pregnancy",
        when: "postpartum",
    },
    {
        id: "limb",
        text: "Severe swelling, redness, or pain of your leg or arm",
        when: "any",
    },
    { id: "tiredness", text: "Overwhelming tiredness", when: "any" },
];
