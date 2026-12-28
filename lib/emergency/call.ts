import { Linking } from "react-native";
import type {
    EmergencyLine,
    EmergencyRole,
    MarketPack,
} from "@/lib/market/packs";

export const callUrl = (line: EmergencyLine): string => `tel:${line.number}`;

export const textUrl = (line: EmergencyLine): string | null =>
    line.sms ? `sms:${line.number}` : null;

export const lineFor = (
    pack: MarketPack,
    role: EmergencyRole,
): EmergencyLine | null =>
    pack.emergencyLines.find((line) => line.role === role) ?? null;

export const callLine = async (line: EmergencyLine): Promise<boolean> => {
    try {
        await Linking.openURL(callUrl(line));
        return true;
    } catch {
        return false;
    }
};
