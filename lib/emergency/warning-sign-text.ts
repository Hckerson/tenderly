import type { WarningSign } from "@/lib/data/warning-signs";
import type { UnitSystem } from "@/lib/units/constants";
import { formatTemperature } from "@/lib/units/measure";

const TEMPERATURE_SLOT = "{temperature}";

export const warningSignText = (
    sign: WarningSign,
    units: UnitSystem,
): string =>
    sign.temperatureCelsius === undefined
        ? sign.text
        : sign.text.replace(
              TEMPERATURE_SLOT,
              formatTemperature(sign.temperatureCelsius, units),
          );
