import { useEffect } from "react";
import { persistQueryCache, restoreQueryCache } from "@/lib/query/persist";
import { queryClient } from "@/lib/query/client";

export const useQueryPersistence = () => {
    useEffect(() => {
        restoreQueryCache(queryClient, Date.now());
        return persistQueryCache(queryClient, () => Date.now());
    }, []);
};
