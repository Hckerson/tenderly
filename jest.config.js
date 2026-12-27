module.exports = {
    preset: "jest-expo",
    testMatch: ["<rootDir>/**/*.test.tsx"],
    testPathIgnorePatterns: [
        "/node_modules/",
        "<rootDir>/.claude/",
        "<rootDir>/.agents/",
        "<rootDir>/dist/",
    ],
    moduleNameMapper: { "^@/(.*)$": "<rootDir>/$1" },
};
