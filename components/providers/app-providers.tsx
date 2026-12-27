import { QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { queryClient } from "@/lib/query/client";
import { useQueryPersistence } from "@/lib/hooks/use-query-persistence";

export type AppProvidersProps = {
    children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
    useQueryPersistence();

    return (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
}
