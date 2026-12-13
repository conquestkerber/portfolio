import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";

import { Breadcrumbs } from "./Breadcrumbs";
import { EditorTab } from "./EditorTab";
import { ExplorerRow } from "./ExplorerRow";
import { NavItem } from "./NavItem";

describe("NavItem", () => {
    it("marks the active route with aria-current", () => {
        render(
            <MemoryRouter initialEntries={["/projects"]}>
                <nav>
                    <NavItem to="/" label="Home" end />
                    <NavItem to="/projects" label="Projects" />
                </nav>
            </MemoryRouter>
        );
        expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("aria-current", "page");
        expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
    });
});

describe("Breadcrumbs", () => {
    it("links ancestors and marks the current item", () => {
        render(
            <MemoryRouter>
                <Breadcrumbs
                    items={[
                        { label: "stefan-mladenovic", to: "/" },
                        { label: "projects", to: "/projects" },
                        { label: "3p-travel.md" },
                    ]}
                />
            </MemoryRouter>
        );
        const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
        expect(nav).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "projects" })).toHaveAttribute("href", "/projects");
        expect(screen.getByText("3p-travel.md")).toHaveAttribute("aria-current", "page");
    });
});

describe("EditorTab", () => {
    const renderTab = (props: Partial<Parameters<typeof EditorTab>[0]> = {}) => {
        const onSelect = vi.fn();
        const onClose = vi.fn();
        render(
            <div role="tablist" aria-label="Open editors">
                <EditorTab
                    id="tab-readme"
                    label="README.md"
                    controls="panel-readme"
                    active
                    onSelect={onSelect}
                    onClose={onClose}
                    {...props}
                />
            </div>
        );
        return { onSelect, onClose, user: userEvent.setup() };
    };

    it("is a selectable tab; the pointer close control is hidden from assistive tech", async () => {
        const { onSelect, onClose, user } = renderTab();
        const tab = screen.getByRole("tab", { name: "README.md" });
        expect(tab).toHaveAttribute("aria-selected", "true");
        expect(tab).toHaveAttribute("aria-controls", "panel-readme");

        await user.click(tab);
        expect(onSelect).toHaveBeenCalledTimes(1);

        expect(tab).toHaveAttribute("aria-keyshortcuts", "Delete");
        expect(screen.queryByRole("button", { name: "Close README.md" })).not.toBeInTheDocument();
        await user.click(screen.getByTitle("Close README.md"));
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("closes with the Delete key", async () => {
        const { onClose, user } = renderTab();
        screen.getByRole("tab").focus();
        await user.keyboard("{Delete}");
        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("can be non-closable", () => {
        renderTab({ onClose: undefined });
        expect(screen.queryByTitle(/close/i)).not.toBeInTheDocument();
    });
});

describe("ExplorerRow", () => {
    it("describes folders and files with tree semantics", () => {
        render(
            <div role="tree" aria-label="Explorer">
                <ExplorerRow name="projects" level={1} isFolder expanded />
                <ExplorerRow name="3p-travel.md" level={2} active tabIndex={0} />
            </div>
        );
        const folder = screen.getByRole("treeitem", { name: "projects/" });
        expect(folder).toHaveAttribute("aria-expanded", "true");
        expect(folder).toHaveAttribute("aria-level", "1");

        const file = screen.getByRole("treeitem", { name: "3p-travel.md" });
        expect(file).toHaveAttribute("aria-selected", "true");
        expect(file).toHaveAttribute("aria-current", "page");
        expect(file).not.toHaveAttribute("aria-expanded");
    });
});
