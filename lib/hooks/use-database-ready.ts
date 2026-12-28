import { useEffect, useState } from "react";
import { database } from "@/lib/storage/database";

export type DatabaseStatus = "opening" | "ready" | "failed";

export const useDatabaseReady = (): DatabaseStatus => {
    const [status, setStatus] = useState<DatabaseStatus>("opening");

    useEffect(() => {
        let live = true;
        database().then(
            () => {
                if (live) setStatus("ready");
            },
            () => {
                if (live) setStatus("failed");
            },
        );
        return () => {
            live = false;
        };
    }, []);

    return status;
};
