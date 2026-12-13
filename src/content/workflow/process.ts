export const workflowSteps = [
    {
        id: "plan",
        title: "Plan",
        text: "Break work into epics and tickets with acceptance criteria; stop for review at the end of every epic.",
    },
    {
        id: "decide",
        title: "Decide",
        text: "Record significant choices as Architecture Decision Records (context, decision, consequences).",
    },
    {
        id: "build",
        title: "Build",
        text: "Implement in small steps inside a layered, feature-oriented architecture with typed content.",
    },
    {
        id: "test",
        title: "Test",
        text: "Unit, component and end-to-end tests plus accessibility audits before anything is called done.",
    },
    {
        id: "review",
        title: "Review",
        text: "Git hooks run Prettier, ESLint, commitlint and type checks; CI repeats lint, types, tests and build.",
    },
    {
        id: "document",
        title: "Document",
        text: "Keep README, architecture, testing, roadmap and content-verification docs in sync with the code.",
    },
] as const;

export const workflowTools = [
    "Git",
    "Conventional Commits",
    "Husky",
    "lint-staged",
    "ESLint",
    "Prettier",
    "TypeScript (strict)",
    "Vitest",
    "Playwright",
    "axe-core",
    "GitHub Actions",
    "Jira-style boards",
] as const;
