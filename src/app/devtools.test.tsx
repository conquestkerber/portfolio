import { act, fireEvent, screen, within } from "@testing-library/react";

import { useWorkspaceStore } from "@/features/workspace";
import { renderApp } from "@/test/render";

const panel = () => within(screen.getByRole("region", { name: "Developer tools" }));
const terminalInput = () => screen.getByRole("textbox", { name: "Terminal command" });
const log = () => within(screen.getByRole("log", { name: "Terminal output" }));

describe("terminal", () => {
    it("starts with help and runs commands with structured output", async () => {
        const { user } = renderApp("/");
        expect(log().getByText("Available commands")).toBeInTheDocument();

        await user.type(terminalInput(), "whoami{Enter}");
        expect(log().getByText("Frontend & Mobile Developer")).toBeInTheDocument();

        await user.type(terminalInput(), "sudo rm -rf /{Enter}");
        expect(log().getByText("command not found: sudo")).toBeInTheDocument();
    });

    it("navigates for project and skill commands", async () => {
        const { user, router } = renderApp("/");
        await user.type(terminalInput(), "project 3p{Enter}");
        expect(router.state.location.pathname).toBe("/projects/3p-travel");

        await user.type(terminalInput(), "skill rtk-query{Enter}");
        expect(router.state.location.search).toBe("?skill=rtk-query");
    });

    it("supports history, completion and clear", async () => {
        const { user } = renderApp("/");
        await user.type(terminalInput(), "contact{Enter}");
        await user.keyboard("{ArrowUp}");
        expect(terminalInput()).toHaveValue("contact");
        await user.keyboard("{ArrowDown}");
        expect(terminalInput()).toHaveValue("");

        await user.type(terminalInput(), "edu");
        await user.keyboard("{Tab}");
        expect(terminalInput()).toHaveValue("education ");
        expect(terminalInput()).toHaveFocus();

        await user.clear(terminalInput());
        await user.type(terminalInput(), "clear{Enter}");
        expect(log().queryByText("Available commands")).not.toBeInTheDocument();
    });

    it("lets Tab leave an empty prompt (no keyboard trap)", async () => {
        const { user } = renderApp("/");
        terminalInput().focus();
        await user.keyboard("{Tab}");
        expect(terminalInput()).not.toHaveFocus();
    });

    it("links listed items", async () => {
        const { user, router } = renderApp("/");
        await user.type(terminalInput(), "experience{Enter}");
        await user.click(log().getByRole("link", { name: "Mobile Developer @ Tyllo" }));
        expect(router.state.location.pathname).toBe("/experience/tyllo");
    });
});

describe("jira board, AI workflow, source control", () => {
    it("shows a clearly labelled demonstration board with ticket details", async () => {
        const { user } = renderApp("/");
        await user.click(panel().getByRole("tab", { name: "Jira Board" }));
        expect(panel().getByText("Demonstration board")).toBeInTheDocument();
        ["Backlog", "To Do", "In Progress", "Code Review", "Done"].forEach((column) => {
            expect(panel().getByRole("region", { name: new RegExp(`^${column}`) })).toBeInTheDocument();
        });
        expect(
            within(panel().getByRole("region", { name: /^Code Review/ })).getByText("Sync error handling")
        ).toBeInTheDocument();

        await user.click(panel().getByRole("button", { name: /Owner \/ member permissions/ }));
        const dialog = screen.getByRole("dialog", { name: "TPP-4 · Owner / member permissions" });
        expect(within(dialog).getByText("Rules enforced on the server as well")).toBeInTheDocument();
        expect(within(dialog).getByText("Demonstration data — not synchronised with Jira.")).toBeInTheDocument();
        expect(within(dialog).getByRole("link", { name: "Permissions in three layers" })).toHaveAttribute(
            "href",
            "/projects/3p-travel#decisions"
        );
    });

    it("switches predefined AI examples and labels them as non-live", async () => {
        const { user } = renderApp("/");
        await user.click(panel().getByRole("tab", { name: "AI Workflow" }));
        expect(panel().getByText(/not a live AI/)).toBeInTheDocument();
        await user.click(panel().getByRole("button", { name: "Debugging" }));
        expect(panel().getByRole("button", { name: "Debugging" })).toHaveAttribute("aria-pressed", "true");
        expect(panel().getByText("Reproduced it with a failing unit test first, then fixed it.")).toBeInTheDocument();
    });

    it("shows an honest empty state for source control", async () => {
        const { user } = renderApp("/");
        await user.click(panel().getByRole("tab", { name: "Source Control" }));
        expect(panel().getByText("No public repositories yet")).toBeInTheDocument();
        expect(panel().queryByText(/\d+ commits?/i)).toBeNull();
    });
});

describe("workflow page", () => {
    it("documents the process and opens tools in the panel", async () => {
        const { user } = renderApp("/workflow");
        expect(await screen.findByRole("heading", { level: 1, name: "Development Workflow" })).toBeInTheDocument();
        expect(within(screen.getByRole("main")).getAllByRole("listitem").length).toBeGreaterThan(6);
        await user.click(screen.getByRole("button", { name: "Open the 3P board (demo)" }));
        expect(useWorkspaceStore.getState()).toMatchObject({ panelOpen: true, panelTab: "jira" });
    });
});

describe("command palette", () => {
    it("opens with Ctrl+K, filters, navigates with the keyboard and closes", async () => {
        const { user, router } = renderApp("/");
        fireEvent.keyDown(window, { key: "k", ctrlKey: true });
        const dialog = screen.getByRole("dialog", { name: "Command palette" });
        const combobox = within(dialog).getByRole("combobox");
        expect(combobox).toHaveFocus();

        await user.type(combobox, "tenfore");
        const options = within(dialog).getAllByRole("option");
        expect(options[0]).toHaveAttribute("aria-selected", "true");
        expect(combobox).toHaveAttribute("aria-activedescendant", options[0]!.id);

        await user.keyboard("{ArrowDown}");
        expect(options[1]).toHaveAttribute("aria-selected", "true");
        await user.keyboard("{ArrowUp}{Enter}");

        expect(router.state.location.pathname).toBe("/projects/tenfore-back-office");
        expect(useWorkspaceStore.getState().paletteOpen).toBe(false);
    });

    it("runs terminal commands and is reachable from the top bar", async () => {
        const { user } = renderApp("/");
        await user.click(screen.getByRole("button", { name: /^Search\s?⌘K/ }));
        const dialog = screen.getByRole("dialog", { name: "Command palette" });
        await user.type(within(dialog).getByRole("combobox"), "run whoami{Enter}");
        expect(useWorkspaceStore.getState().panelTab).toBe("terminal");
        expect(log().getAllByText("whoami").length).toBeGreaterThan(0);
        expect(log().getByText("Frontend & Mobile Developer")).toBeInTheDocument();
    });

    it("shows an empty result message", async () => {
        const { user } = renderApp("/");
        act(() => {
            useWorkspaceStore.getState().setPaletteOpen(true);
        });
        await user.type(screen.getByRole("combobox"), "qqqzzz");
        expect(screen.getByText("No results for “qqqzzz”.")).toBeInTheDocument();
    });
});
