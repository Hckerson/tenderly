import { type ConfigPlugin, withPodfileProperties } from "expo/config-plugins";

const THIRD_PARTY_SQLITE = "expo.updates.useThirdPartySQLitePod";

export const withThirdPartySqlite: ConfigPlugin = (config) =>
    withPodfileProperties(config, (next) => {
        next.modResults[THIRD_PARTY_SQLITE] = "true";
        return next;
    });
