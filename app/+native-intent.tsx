import { resolveDeepLink } from "@/lib/linking/resolve-deep-link";

export function redirectSystemPath({ path }: { path: string }): string {
    return resolveDeepLink(path);
}
