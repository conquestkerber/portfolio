import { Bug, Files, FolderKanban, GitBranch, Search, Settings } from "lucide-react";
import { useNavigate } from "react-router";

import { useActiveNode, useWorkspaceStore } from "@/features/workspace";
import { ActivityBarButton } from "@/shared/components";
import { ROUTES } from "@/shared/constants/routes";

export function ActivityBar() {
    const navigate = useNavigate();
    const node = useActiveNode();
    const sidebarView = useWorkspaceStore((s) => s.sidebarView);
    const toggleSidebarView = useWorkspaceStore((s) => s.toggleSidebarView);
    const panelOpen = useWorkspaceStore((s) => s.panelOpen);
    const panelTab = useWorkspaceStore((s) => s.panelTab);
    const setPanelOpen = useWorkspaceStore((s) => s.setPanelOpen);
    const showPanelTab = useWorkspaceStore((s) => s.showPanelTab);
    const settingsOpen = useWorkspaceStore((s) => s.settingsOpen);
    const setSettingsOpen = useWorkspaceStore((s) => s.setSettingsOpen);

    const sourceControlActive = panelOpen && panelTab === "source-control";
    const toolsActive = panelOpen && panelTab !== "source-control";

    return (
        <nav
            aria-label="Workspace views"
            className="hidden w-activity-bar shrink-0 flex-col items-center gap-1 border-r border-border bg-sidebar py-2 lg:flex"
        >
            <ActivityBarButton
                label="Explorer"
                icon={<Files />}
                active={sidebarView === "explorer"}
                onClick={() => {
                    toggleSidebarView("explorer");
                }}
            />
            <ActivityBarButton
                label="Search files"
                icon={<Search />}
                active={sidebarView === "search"}
                onClick={() => {
                    toggleSidebarView("search");
                }}
            />
            <ActivityBarButton
                label="Projects"
                icon={<FolderKanban />}
                active={node?.section === "projects"}
                onClick={() => {
                    void navigate(ROUTES.projects);
                }}
            />
            <ActivityBarButton
                label="Source control"
                icon={<GitBranch />}
                active={sourceControlActive}
                onClick={() => {
                    if (sourceControlActive) setPanelOpen(false);
                    else showPanelTab("source-control");
                }}
            />
            <ActivityBarButton
                label="Developer tools"
                icon={<Bug />}
                active={toolsActive}
                onClick={() => {
                    if (toolsActive) setPanelOpen(false);
                    else showPanelTab(panelTab === "source-control" ? "terminal" : panelTab);
                }}
            />
            <div className="mt-auto">
                <ActivityBarButton
                    label="Workspace settings"
                    icon={<Settings />}
                    active={settingsOpen}
                    aria-haspopup="dialog"
                    onClick={() => {
                        setSettingsOpen(true);
                    }}
                />
            </div>
        </nav>
    );
}
