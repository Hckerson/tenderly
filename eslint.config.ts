import eslintReact from "@eslint-react/eslint-plugin";
import expo from "eslint-plugin-expo";
import importX from "eslint-plugin-import-x";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint, { type ConfigArray } from "typescript-eslint";
import { starter } from "./tools/eslint";

const HOOKS_OWNED_BY_REACT_HOOKS = [
    "rules-of-hooks",
    "exhaustive-deps",
    "purity",
    "set-state-in-effect",
    "set-state-in-render",
    "static-components",
    "use-memo",
    "refs",
    "error-boundaries",
    "unsupported-syntax",
];

const TRANSPORT_MODULES = ["@/lib/api-client", "@/lib/sync/database"];
const MAX_FILE_LINES = 200;

const GENERATED = [
    "lib/contract/**",
    "lib/storage/migrations/**",
    "uniwind-types.d.ts",
    "expo-env.d.ts",
];
const CONFIG_FILES = ["*.config.js"];
const VIEWS = ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}"];
const SOURCE = [...VIEWS, "lib/**/*.{ts,tsx}"];
const ROUTES = ["app/**/*.tsx"];
const COMPONENTS = ["components/**/*.tsx"];
const PRIMITIVES = ["components/ui/**/*.tsx"];
const TESTS = ["**/*.test.ts", "**/*.test.tsx"];
const TRANSPORT_OWNERS = ["lib/sync/**", "lib/api-client.ts"];

type RestrictedPath = { name: string; importNames?: string[]; message: string };
type RestrictedPattern = { group: string[]; message: string };

const ID_SOURCE =
    "IDs come from newId() in @/lib/utils/id (expo-crypto randomUUID), the UUIDs the backend accepts; never uuid, nanoid, Math.random or Date.now().";

const DATE_NOW =
    "CallExpression[callee.object.name='Date'][callee.property.name='now']";

const ID_SYNTAX = [
    `TemplateLiteral > ${DATE_NOW}`,
    `CallExpression[callee.name='String'] > ${DATE_NOW}`,
    `MemberExpression[property.name='toString'] > ${DATE_NOW}`,
    `Property[key.name=/^id$|Id$/] > ${DATE_NOW}`,
    "Property[key.name=/^id$|Id$/] CallExpression[callee.object.name='Math'][callee.property.name='random']",
].map((selector) => ({ selector, message: ID_SOURCE }));

const TOKENS = "styles/tokens.css";

const VIEW_SYNTAX = [
    {
        selector:
            "JSXAttribute[name.name=/^(style|contentContainerStyle)$/] > JSXExpressionContainer > ObjectExpression",
        message: `Style with className on the tokens in ${TOKENS}; an inline style object is a value nobody named.`,
    },
    {
        selector:
            "CallExpression[callee.object.name='StyleSheet'][callee.property.name='create']",
        message: `Style with className on the tokens in ${TOKENS}, not StyleSheet.create.`,
    },
    ...["JSXText[value=/—/]", "JSXAttribute > Literal[value=/—/]"].map(
        (selector) => ({
            selector,
            message: `No em dashes in visible copy.`,
        }),
    ),
];

const COPY_SYNTAX = [
    "Literal[value=/—/]",
    "TemplateElement[value.raw=/—/]",
].map((selector) => ({
    selector,
    message: `No em dashes in visible copy; constants hold copy.`,
}));

const DEEP_RELATIVE: RestrictedPattern = {
    group: ["../*", "../**"],
    message:
        "Import through the '@/' alias. Deep-relative paths break when a file moves.",
};

const LIB_ABOVE_COMPONENTS: RestrictedPattern = {
    group: ["@/components/*", "@/components/**", "@/app/*", "@/app/**"],
    message:
        "lib/ sits below components/ and app/. Move the shared type to lib/types or the value to lib/constants.",
};

const PRIMITIVE_BASE: RestrictedPattern = {
    group: [
        "radix-ui",
        "@radix-ui/*",
        "react-aria",
        "react-aria-components",
        "@react-aria/*",
        "@rn-primitives/*",
        "react-native-reusables",
        "@base-ui/react",
        "@base-ui/*",
    ],
    message:
        "Primitives are own components on React Native core (Pressable, TextInput, Modal) or @expo/ui. Base UI is web-only; @rn-primitives and react-native-reusables pull Radix.",
};

const LOST_ON_MERIT: RestrictedPattern = {
    group: [
        "nativewind",
        "@react-native-async-storage/async-storage",
        "expo-sqlite",
        "expo-sqlite/*",
        "react-native-get-random-values",
        "swr",
        "valibot",
        "arktype",
        "axios",
        "clsx",
        "classnames",
        "expo-checkbox",
        "@react-native-community/checkbox",
        "expo-image",
        "react-native-svg-transformer",
        "@expo-google-fonts/*",
        "@expo/vector-icons",
        "@expo/vector-icons/*",
        "@react-native-vector-icons/*",
        "react-native-vector-icons",
        "react-native-vector-icons/*",
        "react-native-bootsplash",
    ],
    message:
        "This package lost on merit to the one docs/stack.md records for the same job. Use that, or rank it again through stackcraft.",
};

const LEDGER_BANS: RestrictedPattern = {
    group: [
        "@tabler/*",
        "@mingcute/react",
        "@remixicon/*",
        "@mantine/*",
        "@park-ui/*",
        "@localmode/*",
        "rivet-icons",
        "flowbite-react-icons",
        "@withicons/*",
        "withicons",
        "teenyicons",
        "humbleicons",
        "vadivam",
        "honestui",
        "iconaut-react",
        "@fortawesome/*",
    ],
    message:
        "This source is permanently banned (docs/source-ledger.md). Pick another through ui-sources or stackcraft.",
};

const STORAGE_BOUNDARY: RestrictedPattern = {
    group: [
        "react-native-mmkv",
        "expo-secure-store",
        "@op-engineering/op-sqlite",
    ],
    message:
        "Storage goes through its boundary: @/lib/storage/kv (validated MMKV), @/lib/storage/secure (secrets), @/lib/storage/database (encrypted SQLite) or PowerSync in @/lib/sync.",
};

const SYNC_INTERNALS: RestrictedPattern = {
    group: ["@powersync/*", "drizzle-orm", "drizzle-orm/*"],
    message:
        "Synced data is read and written through a use-<resource> hook in @/lib/hooks, never from a view.",
};

type RestrictedImports = [
    "error",
    { paths: RestrictedPath[]; patterns: RestrictedPattern[] },
];

const restrictedImports = (
    paths: RestrictedPath[] = [],
    patterns: RestrictedPattern[] = [],
): RestrictedImports => [
    "error",
    {
        paths: [
            { name: "uuid", message: ID_SOURCE },
            { name: "nanoid", message: ID_SOURCE },
            ...paths,
        ],
        patterns: [
            DEEP_RELATIVE,
            PRIMITIVE_BASE,
            LOST_ON_MERIT,
            LEDGER_BANS,
            ...patterns,
        ],
    },
];

const VIEW_TRANSPORT_BANS: RestrictedPath[] = TRANSPORT_MODULES.map((name) => ({
    name,
    message:
        "Views consume hooks. Import a use-<resource> hook from @/lib/hooks instead.",
}));

const coreConfig = defineConfig([
    globalIgnores([
        "node_modules/**",
        "dist/**",
        "android/**",
        "ios/**",
        ".expo/**",
        ".claude/**",
        ".agents/**",
        "coverage/**",
        ...GENERATED,
    ]),
    tseslint.configs.strictTypeChecked,
    {
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
    },
    {
        files: ["**/*.{ts,tsx}"],
        extends: [
            eslintReact.configs["strict-type-checked"],
            eslintReact.configs["disable-dom"],
        ],
    },
    {
        files: ["**/*.{ts,tsx}"],
        rules: Object.fromEntries(
            HOOKS_OWNED_BY_REACT_HOOKS.map((rule) => [
                `@eslint-react/${rule}`,
                "off",
            ]),
        ),
    },
    reactHooks.configs.flat["recommended-latest"],
    {
        plugins: { "import-x": importX },
        rules: {
            "import-x/first": "error",
            "import-x/no-duplicates": "error",
            "import-x/newline-after-import": "error",
            "import-x/no-mutable-exports": "error",
            "import-x/no-named-default": "error",
            "expo/no-dynamic-env-var": "error",
            "expo/no-env-var-destructuring": "error",
            "starter/no-comments": "error",
            "no-console": "error",
            "@typescript-eslint/no-explicit-any": "error",
            "@typescript-eslint/consistent-type-imports": [
                "error",
                { fixStyle: "inline-type-imports" },
            ],
            "@typescript-eslint/restrict-template-expressions": [
                "error",
                { allowNumber: true },
            ],
        },
    },
    {
        files: SOURCE,
        rules: {
            "starter/api-access-boundary": [
                "error",
                { clientModules: TRANSPORT_MODULES, hooksDir: "lib/hooks" },
            ],
            "no-restricted-imports": restrictedImports([], [STORAGE_BOUNDARY]),
            "max-lines": [
                "error",
                {
                    max: MAX_FILE_LINES,
                    skipBlankLines: false,
                    skipComments: false,
                },
            ],
            "no-restricted-syntax": ["error", ...ID_SYNTAX],
        },
    },
    {
        files: VIEWS,
        rules: {
            "starter/domain-types-in-lib": "error",
            "no-restricted-imports": restrictedImports(VIEW_TRANSPORT_BANS, [
                STORAGE_BOUNDARY,
                SYNC_INTERNALS,
            ]),
            "no-restricted-syntax": ["error", ...ID_SYNTAX, ...VIEW_SYNTAX],
        },
    },
    {
        files: ["components/providers/**/*.tsx"],
        rules: {
            "no-restricted-imports": restrictedImports([], [STORAGE_BOUNDARY]),
        },
    },
    {
        files: ["lib/**/*.{ts,tsx}"],
        rules: {
            "no-restricted-imports": restrictedImports(
                [],
                [STORAGE_BOUNDARY, LIB_ABOVE_COMPONENTS],
            ),
        },
    },
    {
        files: ["lib/storage/**", "lib/sync/**"],
        rules: {
            "no-restricted-imports": restrictedImports(
                [],
                [LIB_ABOVE_COMPONENTS],
            ),
        },
    },
    {
        files: ["lib/**/constants.ts", "lib/constants.ts"],
        rules: {
            "no-restricted-syntax": ["error", ...ID_SYNTAX, ...COPY_SYNTAX],
        },
    },
    {
        files: TRANSPORT_OWNERS,
        rules: { "starter/api-access-boundary": "off" },
    },
    {
        files: COMPONENTS,
        rules: { "starter/one-component-per-file": "error" },
    },
    {
        files: PRIMITIVES,
        rules: {
            "starter/one-component-per-file": ["error", { compound: true }],
        },
    },
    {
        files: ROUTES,
        rules: { "starter/page-composes-only": "error" },
    },
    {
        files: TESTS,
        rules: {
            "max-lines": "off",
            "@typescript-eslint/no-unsafe-assignment": "off",
            "@typescript-eslint/no-unsafe-argument": "off",
        },
    },
    {
        files: ["tools/**/*.ts", "*.config.ts", "*.config.mts"],
        rules: { "no-console": "off" },
    },
    {
        files: CONFIG_FILES,
        extends: [tseslint.configs.disableTypeChecked],
        languageOptions: {
            sourceType: "commonjs",
            globals: {
                require: "readonly",
                module: "writable",
                __dirname: "readonly",
                process: "readonly",
            },
        },
        rules: { "@typescript-eslint/no-require-imports": "off" },
    },
]);

const ownPlugins: ConfigArray = [{ plugins: { expo, starter } }];

export default [...coreConfig, ...ownPlugins];
