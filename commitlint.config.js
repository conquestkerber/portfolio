const ticketIdPattern = /^PF-\d{3}$/;

export default {
    extends: ["@commitlint/config-conventional"],
    plugins: [
        {
            rules: {
                "scope-ticket-id": ({ scope }) => {
                    if (!scope) return [true];
                    if (!ticketIdPattern.test(scope)) {
                        return [false, `scope must be a roadmap ticket id in format PF-XXX, got "${scope}"`];
                    }
                    return [true];
                },
            },
        },
    ],
    rules: {
        "type-enum": [
            2,
            "always",
            ["feat", "fix", "docs", "style", "refactor", "perf", "test", "build", "ci", "chore", "revert"],
        ],
        "scope-case": [0],
        "scope-ticket-id": [2, "always"],
        "subject-case": [0],
        "subject-min-length": [2, "always", 5],
        "subject-full-stop": [2, "never", "."],
        "header-max-length": [2, "always", 100],
        "body-max-line-length": [2, "always", 100],
    },
};
