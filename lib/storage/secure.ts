import * as SecureStore from "expo-secure-store";
import { z } from "zod";
import { SECURE_KEYS } from "@/lib/constants";

const token = z.string().min(1);

export const readAccessToken = async (): Promise<string | null> => {
    const parsed = token.safeParse(
        await SecureStore.getItemAsync(SECURE_KEYS.accessToken),
    );
    return parsed.success ? parsed.data : null;
};

export const writeAccessToken = (value: string): Promise<void> =>
    SecureStore.setItemAsync(SECURE_KEYS.accessToken, token.parse(value));

export const clearAccessToken = (): Promise<void> =>
    SecureStore.deleteItemAsync(SECURE_KEYS.accessToken);
