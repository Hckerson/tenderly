import * as Updates from "expo-updates";
import { useCallback, useEffect, useRef } from "react";
import { AppState } from "react-native";
import { UPDATE_CHECK_INTERVAL } from "@/lib/constants";
import { shouldCheckForUpdate } from "@/lib/updates/schedule";

const fetchIfAvailable = async (): Promise<void> => {
    try {
        const result = await Updates.checkForUpdateAsync();
        if (result.isAvailable) await Updates.fetchUpdateAsync();
    } catch {
        return;
    }
};

export const useAppUpdate = () => {
    const { isUpdatePending } = Updates.useUpdates();
    const lastCheckedRef = useRef<number | null>(null);

    useEffect(() => {
        const subscription = AppState.addEventListener("change", (state) => {
            const now = Date.now();
            const due = shouldCheckForUpdate({
                enabled: Updates.isEnabled,
                lastCheckedAt: lastCheckedRef.current,
                now,
                interval: UPDATE_CHECK_INTERVAL,
            });
            if (state !== "active" || !due) return;
            lastCheckedRef.current = now;
            void fetchIfAvailable();
        });
        return () => {
            subscription.remove();
        };
    }, []);

    const apply = useCallback(() => Updates.reloadAsync(), []);

    return { isUpdatePending, apply };
};
