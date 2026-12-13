import { Outlet, useLocation } from "react-router";

import { ActivityBar } from "@/features/activity-bar";
import { CommandPalette } from "@/features/command-palette";
import { ContextInspector } from "@/features/context-inspector";
import { BottomPanel } from "@/features/developer-tools";
import { EDITOR_PANEL_ID, EditorTabs, editorTabDomId } from "@/features/editor-tabs";
import { Sidebar } from "@/features/explorer";
import { StatusBar } from "@/features/status-bar";
import { SettingsDialog, TopBar, useActiveFile, useRouteSync, useWorkspaceShortcuts } from "@/features/workspace";

import { WorkspaceBreadcrumbs } from "./WorkspaceBreadcrumbs";
import { WorkspaceDrawers } from "./WorkspaceDrawers";

export function WorkspaceLayout() {
    useRouteSync();
    useWorkspaceShortcuts();
    const activeFile = useActiveFile();
    const { pathname } = useLocation();

    return (
        <div className="flex h-dvh flex-col overflow-hidden">
            <a
                href="#main-content"
                className="sr-only rounded-control bg-surface px-3 py-2 text-fg focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50"
            >
                Skip to content
            </a>
            <TopBar />
            <div className="flex min-h-0 flex-1">
                <ActivityBar />
                <Sidebar />
                <div className="flex min-w-0 flex-1 flex-col bg-workspace">
                    <main id="main-content" tabIndex={-1} className="flex min-h-0 flex-1 flex-col focus:outline-none">
                        <EditorTabs />
                        <div className="min-h-0 flex-1 overflow-y-auto">
                            <div
                                id={EDITOR_PANEL_ID}
                                role="tabpanel"
                                {...(activeFile
                                    ? { "aria-labelledby": editorTabDomId(activeFile.id) }
                                    : { "aria-label": "Editor" })}
                                className="@container px-5 py-4 sm:px-8"
                            >
                                <WorkspaceBreadcrumbs />
                                <div key={pathname} className="mt-4">
                                    <Outlet />
                                </div>
                            </div>
                        </div>
                    </main>
                    <BottomPanel />
                </div>
                <ContextInspector />
            </div>
            <StatusBar />
            <SettingsDialog />
            <CommandPalette />
            <WorkspaceDrawers />
        </div>
    );
}
