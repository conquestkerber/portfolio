import { act, fireEvent, screen, within } from "@testing-library/react";

import { useWorkspaceStore } from "@/features/workspace";
import { renderApp } from "@/test/render";

const tabs = () => within(screen.getByRole("tablist", { name: "Open editors" })).queryAllByRole("tab");
const tabNames = () => tabs().map((t) => t.textContent);
const tree = () => screen.getByRole("tree");

describe("workspace shell", () => {
    it("loads a deep link directly: tab, explorer highlight, breadcrumbs and title", async () => {
        renderApp("/experience/tyllo");

        expect(await screen.findByRole("heading", { level: 1, name: "Tyllo — Mobile Developer" })).toBeInTheDocument();
        expect(screen.getByRole("tab", { name: "experience/tyllo.md" })).toHaveAttribute("aria-selected", "true");
        expect(within(tree()).getByRole("treeitem", { name: "tyllo.md" })).toHaveAttribute("aria-current", "page");
        expect(
            within(screen.getByRole("navigation", { name: "Breadcrumb" })).getByRole("link", { name: "experience" })
        ).toHaveAttribute("href", "/experience");
        expect(document.title).toBe("Tyllo — Mobile Developer — Stefan Mladenovic");
        expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute("aria-current", "page");
    });

    it("opens files from the explorer without duplicating tabs", async () => {
        const { user, router } = renderApp("/");
        await user.click(within(tree()).getByRole("treeitem", { name: "tyllo.md" }));
        await user.click(within(tree()).getByRole("treeitem", { name: "README.md" }));
        await user.click(within(tree()).getByRole("treeitem", { name: "tyllo.md" }));

        expect(router.state.location.pathname).toBe("/experience/tyllo");
        expect(tabNames()).toEqual(["README.md", "experience/tyllo.md"]);
    });

    it("closes the active tab and activates its neighbour, falling back to README", async () => {
        const { user, router } = renderApp("/");
        await user.click(within(tree()).getByRole("treeitem", { name: "tyllo.md" }));
        await user.click(within(tree()).getByRole("treeitem", { name: "tenfore.md" }));
        expect(tabNames()).toEqual(["README.md", "experience/tyllo.md", "experience/tenfore.md"]);

        await user.click(screen.getByTitle("Close experience/tenfore.md"));
        expect(router.state.location.pathname).toBe("/experience/tyllo");

        await user.click(screen.getByTitle("Close README.md"));
        expect(router.state.location.pathname).toBe("/experience/tyllo");
        expect(tabNames()).toEqual(["experience/tyllo.md"]);

        await user.click(screen.getByTitle("Close experience/tyllo.md"));
        expect(router.state.location.pathname).toBe("/");
        expect(tabNames()).toEqual(["README.md"]);
    });

    it("closes a focused tab with Delete and moves focus to the next tab", async () => {
        const { user } = renderApp("/");
        await user.click(within(tree()).getByRole("treeitem", { name: "about.tsx" }));
        screen.getByRole("tab", { name: "about.tsx" }).focus();
        await user.keyboard("{Delete}");

        expect(tabNames()).toEqual(["README.md"]);
        expect(screen.getByRole("tab", { name: "README.md" })).toHaveFocus();
    });

    it("follows browser back and forward", async () => {
        const { user, router } = renderApp("/");
        await user.click(within(tree()).getByRole("treeitem", { name: "workflow.md" }));
        await act(async () => router.navigate(-1));
        expect(screen.getByRole("tab", { name: "README.md" })).toHaveAttribute("aria-selected", "true");
        await act(async () => router.navigate(1));
        expect(screen.getByRole("tab", { name: "workflow.md" })).toHaveAttribute("aria-selected", "true");
    });

    it("supports tree keyboard navigation", async () => {
        const { user, router } = renderApp("/");
        const readme = within(tree()).getByRole("treeitem", { name: "README.md" });
        expect(readme).toHaveAttribute("tabindex", "0");
        readme.focus();

        await user.keyboard("{ArrowDown}{ArrowDown}"); // about.tsx → experience/
        const experience = within(tree()).getByRole("treeitem", { name: "experience/" });
        expect(experience).toHaveFocus();
        expect(experience).toHaveAttribute("aria-expanded", "true");

        await user.keyboard("{ArrowLeft}");
        expect(experience).toHaveAttribute("aria-expanded", "false");
        expect(within(tree()).queryByRole("treeitem", { name: "tyllo.md" })).not.toBeInTheDocument();

        await user.keyboard("{ArrowRight}{ArrowRight}");
        expect(within(tree()).getByRole("treeitem", { name: "tyllo.md" })).toHaveFocus();

        await user.keyboard("{ArrowLeft}");
        expect(experience).toHaveFocus();

        await user.keyboard("{ArrowDown}{Enter}");
        expect(router.state.location.pathname).toBe("/experience/tyllo");

        await user.keyboard("{End}");
        expect(within(tree()).getByRole("treeitem", { name: "resume.pdf" })).toHaveFocus();
    });

    it("shows folder overview pages with correct breadcrumbs", async () => {
        renderApp("/projects");
        expect(await screen.findByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();
        const crumbs = within(screen.getByRole("navigation", { name: "Breadcrumb" })).getAllByRole("listitem");
        expect(crumbs.map((c) => c.textContent).filter(Boolean)).toEqual(["stefan-mladenovic", "projects"]);
        expect(screen.getByRole("link", { name: "3P — Plan · Pay · Places" })).toHaveAttribute(
            "href",
            "/projects/3p-travel"
        );
    });

    it("renders 404 for unknown entity ids", async () => {
        renderApp("/projects/does-not-exist");
        expect(await screen.findByRole("heading", { name: "This page does not exist" })).toBeInTheDocument();
    });
});

describe("activity bar, panels and settings", () => {
    it("toggles the explorer and switches to file search", async () => {
        const { user, router } = renderApp("/");
        const explorer = screen.getByRole("button", { name: "Explorer" });
        expect(explorer).toHaveAttribute("aria-pressed", "true");

        await user.click(explorer);
        expect(screen.queryByRole("tree")).not.toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Search files" }));
        const input = screen.getByRole("searchbox", { name: "Search workspace files" });
        expect(input).toHaveFocus();
        await user.type(input, "tenfore");
        const results = within(screen.getByRole("complementary", { name: "Search" })).getAllByRole("link");
        expect(results.map((r) => r.textContent)).toEqual([
            "tenfore.mdexperience/tenfore.md",
            "tenfore-back-office.mdprojects/professional/tenfore-back-office.md",
        ]);

        await user.click(results[0]!);
        expect(router.state.location.pathname).toBe("/experience/tenfore");
    });

    it("navigates to projects and opens tool panels", async () => {
        const { user, router } = renderApp("/");
        await user.click(screen.getByRole("button", { name: "Projects" }));
        expect(router.state.location.pathname).toBe("/projects");

        await user.click(screen.getByRole("button", { name: "Source control" }));
        expect(screen.getByRole("tab", { name: "Source Control" })).toHaveAttribute("aria-selected", "true");
        await user.click(screen.getByRole("button", { name: "Source control" }));
        expect(screen.queryByRole("region", { name: "Developer tools" })).not.toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Developer tools" }));
        expect(screen.getByRole("tab", { name: "Terminal" })).toHaveAttribute("aria-selected", "true");
    });

    it("switches panel tabs with arrow keys and resizes within limits", async () => {
        const { user } = renderApp("/");
        screen.getByRole("tab", { name: "Terminal" }).focus();
        await user.keyboard("{ArrowRight}");
        expect(screen.getByRole("tab", { name: "Jira Board" })).toHaveAttribute("aria-selected", "true");
        expect(screen.getByRole("tab", { name: "Jira Board" })).toHaveFocus();

        const separator = screen.getByRole("separator", { name: "Resize developer tools panel" });
        const before = Number(separator.getAttribute("aria-valuenow"));
        separator.focus();
        await user.keyboard("{ArrowUp}");
        expect(Number(separator.getAttribute("aria-valuenow"))).toBe(before + 24);
        await user.keyboard("{Home}");
        expect(separator).toHaveAttribute("aria-valuenow", "120");
        await user.keyboard("{ArrowDown}");
        expect(separator).toHaveAttribute("aria-valuenow", "120");

        await user.click(screen.getByRole("button", { name: "Hide panel" }));
        expect(screen.queryByRole("separator")).not.toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Show developer tools panel" }));
        expect(screen.getByRole("separator")).toBeInTheDocument();
    });

    it("hides and restores the context inspector", async () => {
        const { user } = renderApp("/");
        expect(screen.getByRole("complementary", { name: "Context inspector" })).toBeInTheDocument();
        await user.click(screen.getAllByRole("button", { name: "Hide context inspector" })[0]!);
        expect(screen.queryByRole("complementary", { name: "Context inspector" })).not.toBeInTheDocument();
        await user.click(screen.getAllByRole("button", { name: "Show context inspector" })[0]!);
        expect(screen.getByRole("complementary", { name: "Context inspector" })).toBeInTheDocument();
    });

    it("opens settings and restores the default layout", async () => {
        const { user } = renderApp("/");
        await user.click(screen.getByRole("button", { name: "Workspace settings" }));
        const dialog = screen.getByRole("dialog", { name: "Workspace settings" });

        await user.click(within(dialog).getByRole("switch", { name: "Show developer tools panel" }));
        await user.click(within(dialog).getByRole("switch", { name: "Show explorer sidebar" }));
        expect(useWorkspaceStore.getState()).toMatchObject({ panelOpen: false, sidebarView: null });

        await user.click(within(dialog).getByRole("button", { name: "Restore default layout" }));
        expect(useWorkspaceStore.getState()).toMatchObject({ panelOpen: true, sidebarView: "explorer" });
    });

    it("supports Ctrl+B and Ctrl+` shortcuts", () => {
        renderApp("/");
        fireEvent.keyDown(window, { key: "b", ctrlKey: true });
        expect(useWorkspaceStore.getState().sidebarView).toBeNull();
        fireEvent.keyDown(window, { key: "`", code: "Backquote", metaKey: true });
        expect(useWorkspaceStore.getState().panelOpen).toBe(false);
    });
});

describe("persistence", () => {
    it("restores saved preferences and drops unknown files", async () => {
        window.localStorage.setItem(
            "developer-workspace",
            JSON.stringify({
                state: {
                    openTabs: ["about.tsx", "removed.md", 42, "about.tsx"],
                    panelOpen: false,
                    panelHeight: "x",
                    panelTab: "bogus",
                },
                version: 1,
            })
        );
        await useWorkspaceStore.persist.rehydrate();
        expect(useWorkspaceStore.getState()).toMatchObject({
            openTabs: ["about.tsx"],
            panelOpen: false,
            panelHeight: 200,
            panelTab: "terminal",
        });
    });
});
