import { useWorkspaceStore } from "@/features/workspace";
import { useBreakpoint } from "@/shared/hooks/use-breakpoint";
import { WORKSPACE_ROOT_NAME } from "@/content/workspace/explorer-tree";

import { ExplorerTree } from "./ExplorerTree";
import { SearchView } from "./SearchView";

export function Sidebar() {
    const docked = useBreakpoint("lg");
    const view = useWorkspaceStore((s) => s.sidebarView);
    if (!view || !docked) return null;

    const title = view === "explorer" ? "Explorer" : "Search";
    return (
        <aside
            aria-label={title}
            className="flex w-explorer shrink-0 flex-col overflow-hidden border-r border-border bg-sidebar"
        >
            <h2 className="flex h-tabbar shrink-0 items-center px-4 text-2xs font-semibold tracking-wider text-fg-secondary uppercase">
                {title}
            </h2>
            <div className="min-h-0 flex-1 overflow-y-auto px-2 pb-4">
                {view === "explorer" ? (
                    <>
                        <p className="px-2 pb-1 font-mono text-xs text-fg-muted">{WORKSPACE_ROOT_NAME}/</p>
                        <ExplorerTree />
                    </>
                ) : (
                    <SearchView />
                )}
            </div>
        </aside>
    );
}
