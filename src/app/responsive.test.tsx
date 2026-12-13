import { act, fireEvent, screen, within } from "@testing-library/react";

import { useWorkspaceStore } from "@/features/workspace";
import { renderApp } from "@/test/render";
import { setViewportWidth } from "@/test/viewport";

const drawer = (name: string) => screen.getByRole("dialog", { name });

describe("mobile (390px)", () => {
    beforeEach(() => {
        setViewportWidth(390);
    });

    it("moves explorer, tools panel and inspector out of the layout", () => {
        renderApp("/");
        expect(screen.queryByRole("complementary", { name: "Explorer" })).not.toBeInTheDocument();
        expect(screen.queryByRole("region", { name: "Developer tools" })).not.toBeInTheDocument();
        expect(screen.queryByRole("complementary", { name: "Context inspector" })).not.toBeInTheDocument();
    });

    it("opens the menu drawer with navigation, explorer and tools, and closes it on navigation", async () => {
        const { user, router } = renderApp("/");
        const menuButton = screen.getByRole("button", { name: "Open menu" });
        expect(menuButton).toHaveAttribute("aria-expanded", "false");

        await user.click(menuButton);
        const menu = within(drawer("Menu"));
        expect(menuButton).toHaveAttribute("aria-expanded", "true");
        expect(menu.getByRole("navigation", { name: "Main" })).toBeInTheDocument();
        expect(menu.getByRole("tree")).toBeInTheDocument();
        expect(menu.getByRole("button", { name: "Terminal" })).toBeInTheDocument();

        await user.click(menu.getByRole("link", { name: "Projects" }));
        expect(router.state.location.pathname).toBe("/projects");
        expect(screen.queryByRole("dialog", { name: "Menu" })).not.toBeInTheDocument();
    });

    it("opens a file from the explorer inside the drawer", async () => {
        const { user, router } = renderApp("/");
        await user.click(screen.getByRole("button", { name: "Open menu" }));
        await user.click(within(drawer("Menu")).getByRole("treeitem", { name: /about\.tsx/ }));
        expect(router.state.location.pathname).toBe("/about");
        expect(screen.queryByRole("dialog", { name: "Menu" })).not.toBeInTheDocument();
    });

    it("runs the terminal in the tools drawer", async () => {
        const { user } = renderApp("/");
        act(() => {
            useWorkspaceStore.getState().setPanelOpen(false);
        });
        await user.click(screen.getByRole("button", { name: "Show developer tools panel" }));
        const tools = within(drawer("Developer tools"));
        expect(tools.getByRole("tab", { name: "Terminal" })).toHaveAttribute("aria-selected", "true");

        await user.type(tools.getByRole("textbox", { name: "Terminal command" }), "whoami{Enter}");
        expect(tools.getByText("Frontend & Mobile Developer")).toBeInTheDocument();

        await user.click(tools.getByRole("tab", { name: "Jira Board" }));
        expect(tools.getByRole("tab", { name: "Jira Board" })).toHaveAttribute("aria-selected", "true");
        expect(useWorkspaceStore.getState().panelOpen).toBe(false);
    });

    it("reaches tools from the menu drawer and closes with the close button", async () => {
        const { user } = renderApp("/");
        await user.click(screen.getByRole("button", { name: "Open menu" }));
        await user.click(within(drawer("Menu")).getByRole("button", { name: "Source Control" }));
        expect(screen.queryByRole("dialog", { name: "Menu" })).not.toBeInTheDocument();
        const tools = within(drawer("Developer tools"));
        expect(tools.getByRole("tab", { name: "Source Control" })).toHaveAttribute("aria-selected", "true");

        await user.click(tools.getByRole("button", { name: "Close developer tools" }));
        expect(screen.queryByRole("dialog", { name: "Developer tools" })).not.toBeInTheDocument();
    });

    it("toggles the menu drawer with Ctrl+B and the tools drawer with Ctrl+`", () => {
        renderApp("/");
        fireEvent.keyDown(window, { key: "b", ctrlKey: true });
        expect(drawer("Menu")).toBeInTheDocument();
        fireEvent.keyDown(window, { key: "b", ctrlKey: true });
        expect(screen.queryByRole("dialog", { name: "Menu" })).not.toBeInTheDocument();

        fireEvent.keyDown(window, { key: "`", code: "Backquote", ctrlKey: true });
        expect(drawer("Developer tools")).toBeInTheDocument();
    });

    it("closes the drawer when the viewport grows enough to dock the region", async () => {
        const { user } = renderApp("/");
        await user.click(screen.getByRole("button", { name: "Show developer tools panel" }));
        expect(drawer("Developer tools")).toBeInTheDocument();

        act(() => {
            setViewportWidth(800);
        });
        expect(screen.queryByRole("dialog", { name: "Developer tools" })).not.toBeInTheDocument();
        expect(screen.getByRole("region", { name: "Developer tools" })).toBeInTheDocument();
    });
});

describe("tablet (1024px)", () => {
    beforeEach(() => {
        setViewportWidth(1024);
    });

    it("docks explorer and tools, and offers the inspector as a drawer", async () => {
        const { user } = renderApp("/projects/3p-travel");
        expect(screen.getByRole("complementary", { name: "Explorer" })).toBeInTheDocument();
        expect(screen.getByRole("region", { name: "Developer tools" })).toBeInTheDocument();
        expect(screen.queryByRole("complementary", { name: "Context inspector" })).not.toBeInTheDocument();

        const [toggle] = screen.getAllByRole("button", { name: "Show context inspector" });
        if (!toggle) throw new Error("inspector toggle missing");
        await user.click(toggle);
        const inspector = within(drawer("Context inspector"));
        expect(inspector.getByRole("link", { name: /React Native/ })).toBeInTheDocument();

        await user.click(inspector.getByRole("button", { name: "Close context inspector" }));
        expect(screen.queryByRole("dialog", { name: "Context inspector" })).not.toBeInTheDocument();
        expect(useWorkspaceStore.getState().inspectorOpen).toBe(true);
    });
});

describe("desktop (1440px)", () => {
    it("keeps every region docked and never opens drawers", async () => {
        const { user } = renderApp("/");
        expect(screen.getByRole("complementary", { name: "Explorer" })).toBeInTheDocument();
        expect(screen.getByRole("region", { name: "Developer tools" })).toBeInTheDocument();
        expect(screen.getByRole("complementary", { name: "Context inspector" })).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Hide developer tools panel" }));
        expect(screen.queryByRole("region", { name: "Developer tools" })).not.toBeInTheDocument();
        expect(useWorkspaceStore.getState().drawer).toBeNull();
    });
});
