import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

const layer = (name) => ({ group: [`@/${name}`, `@/${name}/**`] });

const noDeepRelative = {
    group: ["../../*"],
    message: 'Use the "@/" alias instead of deep relative imports across modules.',
};

const restrict = (forbidden, message, extra = []) => ({
    "no-restricted-imports": [
        "error",
        {
            patterns: [...forbidden.map((name) => ({ ...layer(name), message })), noDeepRelative, ...extra],
        },
    ],
});

export default defineConfig([
    globalIgnores(["dist", "coverage", "playwright-report", "test-results", "node_modules"]),

    {
        files: ["**/*.{ts,tsx}"],
        extends: [
            js.configs.recommended,
            tseslint.configs.strictTypeChecked,
            tseslint.configs.stylisticTypeChecked,
            reactHooks.configs.flat["recommended-latest"],
            reactRefresh.configs.vite,
        ],
        languageOptions: {
            ecmaVersion: 2023,
            globals: globals.browser,
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
            "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
            "@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
            "no-console": ["warn", { allow: ["warn", "error"] }],
            "no-eval": "error",
            "no-implied-eval": "error",
            "no-new-func": "error",
        },
    },

    {
        files: ["src/**/*.tsx"],
        ...jsxA11y.flatConfigs.strict,
    },

    {
        files: ["src/shared/**/*.{ts,tsx}"],
        rules: restrict(
            ["app", "features", "entities", "content"],
            "shared/ is the lowest layer and must not depend on app, features, entities or content."
        ),
    },
    {
        files: ["src/entities/**/*.{ts,tsx}"],
        rules: restrict(["app", "features", "content"], "entities/ may only depend on shared/."),
    },
    {
        files: ["src/content/**/*.{ts,tsx}"],
        rules: restrict(
            ["app", "features"],
            "content/ is pure typed data and may only depend on entities/ and shared/."
        ),
    },
    {
        files: ["src/features/**/*.{ts,tsx}"],
        rules: restrict(["app"], "features/ must not depend on app/.", [
            {
                group: ["@/features/*/**"],
                message: 'Import other features through their public index (e.g. "@/features/explorer").',
            },
        ]),
    },

    {
        files: ["**/*.{test,spec}.{ts,tsx}", "src/test/**/*.{ts,tsx}", "tests/**/*.ts"],
        rules: {
            "@typescript-eslint/no-non-null-assertion": "off",
            "@typescript-eslint/unbound-method": "off",
        },
    },

    {
        files: ["**/*.{js,mjs,cjs}"],
        extends: [js.configs.recommended],
        languageOptions: { globals: globals.node },
    },

    prettier,
]);
