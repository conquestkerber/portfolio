export interface AiUseCase {
    id: string;
    title: string;
    prompt: string;
    response: string[];
    review: string[];
}

export const aiUseCases: AiUseCase[] = [
    {
        id: "architecture",
        title: "Architecture exploration",
        prompt: "Propose a structure for an IDE-style portfolio where all professional data lives in one place.",
        response: [
            "Layers: app → features → content → entities → shared.",
            "Typed content modules with stable ids and relationship selectors.",
            "URL as source of truth; a small store for workspace UI state only.",
        ],
        review: [
            "Accepted the layering, but required the boundaries to be enforced by ESLint, not just documented.",
            "Recorded the decisions as ADRs so they can be reviewed later.",
        ],
    },
    {
        id: "requirements",
        title: "Requirements analysis",
        prompt: "Turn the product brief into epics and tickets with acceptance criteria.",
        response: [
            "Nine epics (PF-01 – PF-09), each with tickets and acceptance criteria.",
            "A content verification list for unconfirmed facts.",
        ],
        review: [
            "Decided to stop after every epic for review instead of building everything at once.",
            "Answered open content questions before they reached the UI.",
        ],
    },
    {
        id: "planning",
        title: "Technical planning",
        prompt: "How do we keep installs reproducible on any machine without forcing a Node or npm upgrade?",
        response: [
            "Resolve all dependencies from one fixed release window with --before.",
            "Pin exact versions and verify Node engine ranges and peer dependencies.",
        ],
        review: [
            "Checked that the lockfile resolves only from the public npm registry.",
            "Documented the policy in ADR 0003 so upgrades stay deliberate.",
        ],
    },
    {
        id: "refactoring",
        title: "Refactoring",
        prompt: "The home page squeezes into a narrow column when both side panels are open.",
        response: [
            "Layouts used viewport breakpoints, but the editor width depends on open panels.",
            "Switch page layouts to container queries on the editor panel.",
        ],
        review: [
            "Verified the result on 1920, 1440, 1366 and mobile widths with screenshots.",
            "Applied the same pattern to every content page.",
        ],
    },
    {
        id: "code-review",
        title: "Code review",
        prompt: "Review the new pages for accessibility problems.",
        response: [
            "The Download CV link announced its label twice.",
            "Clear-search and breadcrumb targets were smaller than 24×24 px (WCAG 2.2).",
        ],
        review: [
            "Confirmed each finding with an automated axe audit before fixing.",
            "Re-ran the audit on every page and viewport afterwards.",
        ],
    },
    {
        id: "tests",
        title: "Test generation",
        prompt: "Add tests that stop the portfolio from publishing inaccurate content.",
        response: [
            "Content integrity tests: links between entities, CV periods, evidence for every skill.",
            "A guard that fails if a phone number appears in content.",
        ],
        review: [
            "Checked each rule against the owner's decisions (email only, no invented experience).",
            "Kept the tests on behaviour, not snapshots.",
        ],
    },
    {
        id: "debugging",
        title: "Debugging",
        prompt: "Folder pages show the folder twice in the breadcrumbs.",
        response: [
            "The ancestor helper treated a folder id ending in “/” as its own parent.",
            "Strip the trailing slash before computing ancestors.",
        ],
        review: [
            "Reproduced it with a failing unit test first, then fixed it.",
            "Added a regression test for folder ids.",
        ],
    },
    {
        id: "documentation",
        title: "Documentation",
        prompt: "Document why the app uses in-house accessible components instead of a UI library.",
        response: ["An ADR covering context, decision and consequences, including when to revisit it."],
        review: [
            "Edited the reasoning to match the actual constraints of the project.",
            "Linked it from the design system guide.",
        ],
    },
];
