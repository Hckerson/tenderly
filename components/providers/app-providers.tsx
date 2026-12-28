import { QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { queryClient } from "@/lib/query/client";
import { useAppUpdate } from "@/lib/hooks/use-app-update";
import { useDatabaseReady } from "@/lib/hooks/use-database-ready";
import { useQueryPersistence } from "@/lib/hooks/use-query-persistence";

export type AppProvidersProps = {
    children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
    useQueryPersistence();
    useAppUpdate();
    useDatabaseReady();

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
}
