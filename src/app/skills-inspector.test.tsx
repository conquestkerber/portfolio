import { screen, within } from "@testing-library/react";

import { skills } from "@/content/skills/skills";
import { renderApp } from "@/test/render";

const inspector = () => within(screen.getByRole("complementary", { name: "Context inspector" }));
const main = () => within(screen.getByRole("main"));

describe("skills explorer", () => {
    it("shows every skill grouped by category with an evidence legend — no percentages", async () => {
        renderApp("/skills");
        expect(await screen.findByRole("heading", { level: 1, name: "Skills" })).toBeInTheDocument();
        expect(screen.getByRole("status")).toHaveTextContent(`${String(skills.length)} skills`);
        expect(main().getByText("Familiar / Learning")).toBeInTheDocument();
        expect(document.body.textContent).not.toMatch(/\d+\s?%/);
    });

    it("filters by category, experience type and search, keeping state in the URL", async () => {
        const { user, router } = renderApp("/skills");
        await user.click(screen.getByRole("button", { name: "State & Data" }));
        await user.click(screen.getByRole("button", { name: "Professional" }));
        expect(router.state.location.search).toBe("?category=state-data&level=professional");
        await user.type(screen.getByRole("searchbox", { name: "Search skills" }), "react query");
        expect(
            main()
                .getAllByRole("button", { pressed: false })
                .map((b) => b.textContent)
        ).toContain("React QueryProfessional1 project");
        expect(screen.getByRole("status")).toHaveTextContent("1 skill");
    });

    it("selecting a skill updates the URL and the inspector, with navigable evidence", async () => {
        const { user, router } = renderApp("/skills");
        await user.click(main().getByRole("button", { name: /^React NativeProfessional/ }));
        expect(router.state.location.search).toBe("?skill=react-native");
        expect(main().getByRole("button", { name: /^React NativeProfessional/ })).toHaveAttribute(
            "aria-pressed",
            "true"
        );

        expect(inspector().getByRole("heading", { name: "React Native" })).toBeInTheDocument();
        expect(inspector().getByText("Professional Experience")).toBeInTheDocument();
        expect(inspector().getByText("Forbes Adria apps for five markets")).toBeInTheDocument();

        await user.click(inspector().getByRole("link", { name: "3P — Plan · Pay · Places" }));
        expect(router.state.location.pathname).toBe("/projects/3p-travel");
    });

    it("opens category files and rejects unknown ones", async () => {
        renderApp("/skills/mobile");
        expect(await screen.findByRole("heading", { level: 1, name: "Mobile" })).toBeInTheDocument();
        expect(inspector().getByRole("link", { name: "Expo Router" })).toHaveAttribute(
            "href",
            "/skills?skill=expo-router"
        );
    });

    it("renders 404 for unknown skill files", async () => {
        renderApp("/skills/cooking");
        expect(await screen.findByRole("heading", { name: "This page does not exist" })).toBeInTheDocument();
    });
});

describe("context inspector", () => {
    it("shows core technologies on README with the first one expanded", async () => {
        renderApp("/");
        await screen.findByRole("heading", { level: 1, name: "Stefan Mladenovic" });
        expect(inspector().getByText("Core technologies")).toBeInTheDocument();
        expect(inspector().getByRole("button", { name: "React Native" })).toHaveAttribute("aria-expanded", "true");
        expect(inspector().getByRole("button", { name: "TypeScript" })).toHaveAttribute("aria-expanded", "false");
        expect(inspector().getByRole("link", { name: "N1" })).toHaveAttribute("href", "/projects/n1");
    });

    it("describes the selected experience with clickable related entities", async () => {
        const { user, router } = renderApp("/experience/tyllo");
        await screen.findByRole("heading", { level: 1, name: "Tyllo — Mobile Developer" });
        expect(inspector().getByText("Mobile Developer")).toBeInTheDocument();
        expect(inspector().getByRole("link", { name: "Nova" })).toHaveAttribute("href", "/projects/nova");
        await user.click(inspector().getByRole("link", { name: "Appium (Java, TestNG)" }));
        expect(router.state.location.search).toBe("?skill=appium");
        expect(
            inspector().getByText("End-to-end UI and API tests for all apps on Android and iOS")
        ).toBeInTheDocument();
    });

    it("summarises a project: status, stack, implemented vs planned, decisions", async () => {
        renderApp("/projects/3p-travel");
        await screen.findByRole("heading", { level: 1, name: "3P — Plan · Pay · Places" });
        expect(inspector().getByText("In Development")).toBeInTheDocument();
        expect(inspector().getByText("3 implemented")).toBeInTheDocument();
        expect(inspector().getByText("4 planned")).toBeInTheDocument();
        expect(inspector().getByText("Offline-first with PowerSync")).toBeInTheDocument();
        expect(inspector().getByRole("link", { name: "Expo" })).toHaveAttribute("href", "/skills?skill=expo");
    });

    it("links technologies on detail pages to their skills (cross-navigation)", async () => {
        const { user, router } = renderApp("/projects/n1");
        const stack = within(await screen.findByRole("region", { name: "Technology stack" }));
        await user.click(stack.getByRole("link", { name: "Huawei (HMS / AppGallery)" }));
        expect(router.state.location.pathname).toBe("/skills");
        expect(router.state.location.search).toBe("?skill=huawei");
        expect(inspector().getByRole("heading", { name: "Huawei (HMS / AppGallery)" })).toBeInTheDocument();
    });

    it("falls back to file context and survives collapse / restore", async () => {
        const { user } = renderApp("/workflow");
        await screen.findByRole("heading", { level: 1, name: "Development Workflow" });
        expect(inspector().getByText("workflow.md")).toBeInTheDocument();

        await user.click(screen.getAllByRole("button", { name: "Hide context inspector" })[0]!);
        expect(screen.queryByRole("complementary", { name: "Context inspector" })).not.toBeInTheDocument();
        await user.click(screen.getAllByRole("button", { name: "Show context inspector" })[0]!);
        expect(inspector().getByText("workflow.md")).toBeInTheDocument();
    });

    it("ignores unknown skill ids in the URL", async () => {
        renderApp("/skills?skill=does-not-exist");
        await screen.findByRole("heading", { level: 1, name: "Skills" });
        expect(inspector().getByText("Selected")).toBeInTheDocument();
    });
});
