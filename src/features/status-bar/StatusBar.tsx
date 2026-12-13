import { Atom, PanelBottom, PanelRight } from "lucide-react";

import { siteConfig } from "@/content/profile/site";
import { useActiveNode, useWorkspaceStore } from "@/features/workspace";
import { StatusBarItem } from "@/shared/components";
import { useBreakpoint } from "@/shared/hooks/use-breakpoint";

export function StatusBar() {
    const node = useActiveNode();
    const panelOpen = useWorkspaceStore((s) => s.panelOpen);
    const togglePanel = useWorkspaceStore((s) => s.togglePanel);
    const inspectorOpen = useWorkspaceStore((s) => s.inspectorOpen);
    const toggleInspector = useWorkspaceStore((s) => s.toggleInspector);
    const drawer = useWorkspaceStore((s) => s.drawer);
    const panelVisible = useBreakpoint("md") ? panelOpen : drawer === "tools";
    const inspectorVisible = useBreakpoint("xl") ? inspectorOpen : drawer === "inspector";

    return (
        <footer className="flex h-statusbar shrink-0 items-stretch justify-between overflow-hidden border-t border-border bg-sidebar">
            <div className="flex min-w-0 items-stretch">
                <StatusBarItem visibleFrom="sm">{siteConfig.productName}</StatusBarItem>
                {node && (
                    <StatusBarItem className="min-w-0">
                        <span className="sr-only">Current file: </span>
                        <span className="truncate">{node.id}</span>
                    </StatusBarItem>
                )}
            </div>
            <div className="flex shrink-0 items-stretch">
                <StatusBarItem icon={<span className="size-2 rounded-full bg-success" />}>Ready</StatusBarItem>
                <StatusBarItem
                    icon={<PanelBottom />}
                    label={panelVisible ? "Hide developer tools panel" : "Show developer tools panel"}
                    onClick={togglePanel}
                >
                    Panel
                </StatusBarItem>
                <StatusBarItem
                    visibleFrom="md"
                    icon={<PanelRight />}
                    label={inspectorVisible ? "Hide context inspector" : "Show context inspector"}
                    onClick={toggleInspector}
                >
                    Inspector
                </StatusBarItem>
                <StatusBarItem visibleFrom="sm" icon={<Atom />}>
                    React
                </StatusBarItem>
                <StatusBarItem visibleFrom="sm">TypeScript</StatusBarItem>
                <StatusBarItem>v{siteConfig.version}</StatusBarItem>
            </div>
        </footer>
    );
}
