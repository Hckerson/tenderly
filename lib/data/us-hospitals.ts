import { z } from "zod";
import raw from "./us-hospitals.json";

const hospitalSchema = z.object({
    ccn: z.string().min(1),
    name: z.string().min(1),
    phone: z.string(),
    address: z.string(),
    city: z.string(),
    state: z.string().length(2),
    zip: z.string(),
    emergency: z.boolean(),
    confidence: z.enum(["both", "obstetric", "birthingFriendly"]),
    lat: z.number().min(-90).max(90),
    lon: z.number().min(-180).max(180),
    approximate: z.boolean(),
});

export const hospitalFileSchema = z.object({
    dataDate: z.string(),
    builtOn: z.string(),
    hospitals: z.array(hospitalSchema),
});

export type Hospital = z.infer<typeof hospitalSchema>;

export type HospitalFile = z.infer<typeof hospitalFileSchema>;

export const US_HOSPITALS_SOURCE = {
    name: "CMS Provider of Services (obstetric services) and Hospital General Information (birthing-friendly)",
    url: "https://data.cms.gov/provider-data/dataset/xubh-q36u",
} as const;

let parsed: HospitalFile | null = null;

export const usHospitals = (): HospitalFile => {
    parsed ??= hospitalFileSchema.parse(raw);
    return parsed;
};
