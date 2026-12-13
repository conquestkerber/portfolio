import { GitBranch, Layers, Search, Settings, SquareKanban, Sparkles, Terminal } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { NavLink, useLocation } from "react-router";

import { InspectorContent } from "@/features/context-inspector";
import { DeveloperTools } from "@/features/developer-tools";
import { ExplorerTree } from "@/features/explorer";
import { MAIN_NAV, useWorkspaceStore, type PanelTabId } from "@/features/workspace";
import { WORKSPACE_ROOT_NAME } from "@/content/workspace/explorer-tree";
import { Drawer } from "@/shared/components";
import { useBreakpoint } from "@/shared/hooks/use-breakpoint";
import { cn } from "@/shared/utils/cn";

const TOOL_LINKS: { tab: PanelTabId; label: string; icon: ReactNode }[] = [
    { tab: "terminal", label: "Terminal", icon: <Terminal /> },
    { tab: "jira", label: "Jira Board", icon: <SquareKanban /> },
    { tab: "ai-workflow", label: "AI Workflow", icon: <Sparkles /> },
    { tab: "source-control", label: "Source Control", icon: <GitBranch /> },
];

const rowClasses =
    "flex min-h-11 w-full items-center gap-3 rounded-control px-3 text-left text-sm text-fg-secondary transition-base hover:bg-surface-interactive hover:text-fg [&_svg]:size-4 [&_svg]:shrink-0";

function DrawerSection({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section aria-label={title} className="border-b border-border px-2 py-3 last:border-b-0">
            <h3 className="px-3 pb-1 text-2xs font-semibold tracking-wider text-fg-muted uppercase">{title}</h3>
            {children}
        </section>
    );
}

export function WorkspaceDrawers() {
    const { pathname } = useLocation();
    const drawer = useWorkspaceStore((s) => s.drawer);
    const setDrawer = useWorkspaceStore((s) => s.setDrawer);
    const revealPanelTab = useWorkspaceStore((s) => s.revealPanelTab);
    const toggleInspector = useWorkspaceStore((s) => s.toggleInspector);
    const setPaletteOpen = useWorkspaceStore((s) => s.setPaletteOpen);
    const setSettingsOpen = useWorkspaceStore((s) => s.setSettingsOpen);
    const isMd = useBreakpoint("md");
    const isLg = useBreakpoint("lg");
    const isXl = useBreakpoint("xl");

    useEffect(() => {
        useWorkspaceStore.getState().setDrawer(null);
    }, [pathname]);

    useEffect(() => {
        if ((drawer === "navigation" && isLg) || (drawer === "inspector" && isXl) || (drawer === "tools" && isMd)) {
            setDrawer(null);
        }
    }, [drawer, isMd, isLg, isXl, setDrawer]);

    const close = () => {
        setDrawer(null);
    };

    return (
        <>
            <Drawer open={drawer === "navigation"} onClose={close} title="Menu" side="left">
                <nav aria-label="Main" className="border-b border-border px-2 py-3">
                    <ul>
                        {MAIN_NAV.map((item) => (
                            <li key={item.to}>
                                <NavLink
                                    to={item.to}
                                    end={item.end}
                                    onClick={close}
                                    className={({ isActive }) =>
                                        cn(rowClasses, isActive && "bg-surface-interactive font-medium text-fg")
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
                <DrawerSection title="Explorer">
                    <p className="px-3 pb-1 font-mono text-xs text-fg-muted">{WORKSPACE_ROOT_NAME}/</p>
                    <ExplorerTree />
                </DrawerSection>
                <DrawerSection title="Tools">
                    <ul>
                        <li>
                            <button
                                type="button"
                                className={rowClasses}
                                aria-haspopup="dialog"
                                onClick={() => {
                                    close();
                                    setPaletteOpen(true);
                                }}
                            >
                                <Search aria-hidden="true" /> Search
                            </button>
                        </li>
                        {!isXl && (
                            <li>
                                <button
                                    type="button"
                                    className={rowClasses}
                                    aria-haspopup="dialog"
                                    onClick={toggleInspector}
                                >
                                    <Layers aria-hidden="true" /> Context inspector
                                </button>
                            </li>
                        )}
                        {TOOL_LINKS.map((tool) => (
                            <li key={tool.tab}>
                                <button
                                    type="button"
                                    className={rowClasses}
                                    onClick={() => {
                                        revealPanelTab(tool.tab);
                                    }}
                                >
                                    <span aria-hidden="true" className="contents">
                                        {tool.icon}
                                    </span>
                                    {tool.label}
                                </button>
                            </li>
                        ))}
                        <li>
                            <button
                                type="button"
                                className={rowClasses}
                                aria-haspopup="dialog"
                                onClick={() => {
                                    close();
                                    setSettingsOpen(true);
                                }}
                            >
                                <Settings aria-hidden="true" /> Workspace settings
                            </button>
                        </li>
                    </ul>
                </DrawerSection>
            </Drawer>

            <Drawer
                open={drawer === "inspector"}
                onClose={close}
                title="Context inspector"
                titleIcon={<Layers />}
                side="right"
            >
                <div className="p-4">
                    <InspectorContent />
                </div>
            </Drawer>

            <Drawer open={drawer === "tools"} onClose={close} title="Developer tools" side="bottom">
                <DeveloperTools />
            </Drawer>
        </>
    );
}
