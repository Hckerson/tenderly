import { APP_SCHEME, ROUTES, type AppRoute } from "@/lib/constants";

const KNOWN_ROUTES = new Set<string>(Object.values(ROUTES));

const SCHEME_LINK = /^([a-z][a-z0-9+.-]*):\/\/([^?#]*)/i;

const isAppRoute = (path: string): path is AppRoute => KNOWN_ROUTES.has(path);

const normalise = (path: string): string =>
    `/${path}`.replace(/\/{2,}/g, "/").replace(/(.)\/$/, "$1");

const pathOf = (raw: string): string | null => {
    if (raw.startsWith("/")) return normalise(raw.split(/[?#]/)[0] ?? "");
    const match = SCHEME_LINK.exec(raw);
    if (match?.[1]?.toLowerCase() !== APP_SCHEME) return null;
    return normalise(match[2] ?? "");
};

export const resolveDeepLink = (raw: string): AppRoute => {
    const path = pathOf(raw);
    return path !== null && isAppRoute(path) ? path : ROUTES.home;
};
