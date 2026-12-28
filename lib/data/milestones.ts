import { inches, ounces, pounds, type Measure } from "@/lib/units/measure";
import type { SourceKey } from "./sources";

export type Milestone = {
    week: number;
    length: Measure;
    weight: Measure | null;
    facts: readonly string[];
    source: SourceKey;
};

export const MILESTONES: readonly Milestone[] = [
    {
        week: 4,
        length: { min: inches(1 / 25), qualifier: "about" },
        weight: null,
        facts: [
            "Your baby's brain and spinal cord have begun to form.",
            "The heart begins to form.",
            "Arm and leg buds appear.",
        ],
        source: "owhStages",
    },
    {
        week: 8,
        length: { min: inches(1), qualifier: "nearly" },
        weight: { min: ounces(1 / 8), qualifier: "lessThan" },
        facts: [
            "All major organs and external body structures have begun to form.",
            "Your baby's heart beats with a regular rhythm.",
            "Fingers and toes have begun to form.",
            "Eyelids have formed and the umbilical cord is clearly visible.",
        ],
        source: "owhStages",
    },
    {
        week: 12,
        length: { min: inches(3), qualifier: "about" },
        weight: { min: ounces(1), qualifier: "nearly" },
        facts: [
            "Nerves and muscles begin to work together. Your baby can make a fist.",
            "Eyelids close to protect the developing eyes until about week 28.",
        ],
        source: "owhStages",
    },
    {
        week: 16,
        length: { min: inches(4), max: inches(5), qualifier: "about" },
        weight: { min: ounces(3), qualifier: "nearly" },
        facts: [
            "Muscle and bone continue to form a more complete skeleton.",
            "Skin begins to form. You can nearly see through it.",
            "Your baby makes sucking motions with the mouth.",
        ],
        source: "owhStages",
    },
    {
        week: 20,
        length: { min: inches(6), qualifier: "about" },
        weight: { min: ounces(9), qualifier: "about" },
        facts: [
            "Your baby is more active. You might feel slight fluttering.",
            "Eyebrows, eyelashes, fingernails and toenails have formed.",
            "Your baby can hear and swallow.",
        ],
        source: "owhStages",
    },
    {
        week: 24,
        length: { min: inches(12), qualifier: "about" },
        weight: { min: pounds(1.5), qualifier: "about" },
        facts: [
            "Bone marrow begins to make blood cells.",
            "Taste buds, footprints and fingerprints have formed.",
            "Your baby sleeps and wakes regularly.",
        ],
        source: "owhStages",
    },
    {
        week: 32,
        length: { min: inches(15), max: inches(17), qualifier: "about" },
        weight: { min: pounds(4), max: pounds(4.5), qualifier: "about" },
        facts: [
            "Bones are fully formed, but still soft.",
            "Kicks and jabs are forceful.",
            "The eyes can open, close and sense changes in light.",
        ],
        source: "owhStages",
    },
    {
        week: 36,
        length: { min: inches(16), max: inches(19), qualifier: "about" },
        weight: { min: pounds(6), max: pounds(6.5), qualifier: "about" },
        facts: [
            "Body fat increases.",
            "Movements are less forceful, but you will feel stretches and wiggles.",
        ],
        source: "owhStages",
    },
    {
        week: 39,
        length: { min: inches(19), max: inches(21), qualifier: "exact" },
        weight: { min: pounds(6, 2), max: pounds(9, 2), qualifier: "exact" },
        facts: [
            "At 39 weeks, your baby is considered full term.",
            "Your baby's organs are ready to function on their own.",
            "Your baby may turn head-down for birth.",
        ],
        source: "owhStages",
    },
];
