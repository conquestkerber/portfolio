import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { explorerTree } from "@/content/workspace/explorer-tree";
import { allFiles, allFolders } from "@/entities/workspace-file";
import { matchesBreakpoint } from "@/shared/utils/media";

import { safeLocalStorage } from "../lib/safe-storage";
import { closeTab, openTab, sanitizeTabs } from "../lib/tabs";

export type SidebarView = "explorer" | "search";
export type PanelTabId = "terminal" | "jira" | "ai-workflow" | "source-control";
export type WorkspaceDrawer = "navigation" | "inspector" | "tools";

export const PANEL_MIN_HEIGHT = 120;
export const PANEL_DEFAULT_HEIGHT = 200;
export const PANEL_MAX_RATIO = 0.6;

export const clampPanelHeight = (height: number, viewportHeight: number): number =>
    Math.round(
        Math.min(Math.max(height, PANEL_MIN_HEIGHT), Math.max(PANEL_MIN_HEIGHT, viewportHeight * PANEL_MAX_RATIO))
    );

const FILE_IDS = new Set(allFiles(explorerTree).map((f) => f.id));
const FOLDER_IDS = new Set(allFolders(explorerTree).map((f) => f.id));

export interface WorkspaceState {
    openTabs: string[];
    sidebarView: SidebarView | null;
    expandedFolders: string[];
    inspectorOpen: boolean;
    panelOpen: boolean;
    panelHeight: number;
    panelTab: PanelTabId;
    settingsOpen: boolean;
    paletteOpen: boolean;
    drawer: WorkspaceDrawer | null;

    openFile: (id: string, activeId?: string | null) => void;
    closeFile: (id: string, activeId: string | null) => string | null;
    toggleSidebarView: (view: SidebarView) => void;
    setSidebarView: (view: SidebarView | null) => void;
    toggleFolder: (id: string) => void;
    expandFolders: (ids: string[]) => void;
    setInspectorOpen: (open: boolean) => void;
    setPanelOpen: (open: boolean) => void;
    showPanelTab: (tab: PanelTabId) => void;
    setPanelHeight: (height: number) => void;
    setSettingsOpen: (open: boolean) => void;
    setPaletteOpen: (open: boolean) => void;
    resetLayout: () => void;
    setDrawer: (drawer: WorkspaceDrawer | null) => void;
    toggleExplorer: () => void;
    togglePanel: () => void;
    toggleInspector: () => void;
    revealPanelTab: (tab: PanelTabId) => void;
}

const DEFAULT_LAYOUT = {
    sidebarView: "explorer" as SidebarView | null,
    expandedFolders: ["experience/", "projects/"],
    inspectorOpen: true,
    panelOpen: true,
    panelHeight: PANEL_DEFAULT_HEIGHT,
    panelTab: "terminal" as PanelTabId,
};

export const useWorkspaceStore = create<WorkspaceState>()(
    persist(
        (set, get) => ({
            openTabs: [],
            ...DEFAULT_LAYOUT,
            settingsOpen: false,
            paletteOpen: false,
            drawer: null,

            openFile: (id, activeId) => {
                set((s) => (s.openTabs.includes(id) ? s : { openTabs: openTab(s.openTabs, id, activeId) }));
            },
            closeFile: (id, activeId) => {
                const result = closeTab(get().openTabs, id, activeId);
                set({ openTabs: result.tabs });
                return result.nextActive;
            },
            toggleSidebarView: (view) => {
                set((s) => ({ sidebarView: s.sidebarView === view ? null : view }));
            },
            setSidebarView: (view) => {
                set({ sidebarView: view });
            },
            toggleFolder: (id) => {
                set((s) => ({
                    expandedFolders: s.expandedFolders.includes(id)
                        ? s.expandedFolders.filter((f) => f !== id)
                        : [...s.expandedFolders, id],
                }));
            },
            expandFolders: (ids) => {
                set((s) => {
                    const missing = ids.filter((id) => !s.expandedFolders.includes(id));
                    return missing.length ? { expandedFolders: [...s.expandedFolders, ...missing] } : s;
                });
            },
            setInspectorOpen: (open) => {
                set({ inspectorOpen: open });
            },
            setPanelOpen: (open) => {
                set({ panelOpen: open });
            },
            showPanelTab: (tab) => {
                set({ panelTab: tab, panelOpen: true });
            },
            setPanelHeight: (height) => {
                set({ panelHeight: Math.round(height) });
            },
            setSettingsOpen: (open) => {
                set({ settingsOpen: open });
            },
            setPaletteOpen: (open) => {
                set({ paletteOpen: open });
            },
            resetLayout: () => {
                set({ ...DEFAULT_LAYOUT });
            },
            setDrawer: (drawer) => {
                set({ drawer });
            },
            toggleExplorer: () => {
                if (matchesBreakpoint("lg")) set((s) => ({ sidebarView: s.sidebarView ? null : "explorer" }));
                else set((s) => ({ drawer: s.drawer === "navigation" ? null : "navigation" }));
            },
            togglePanel: () => {
                if (matchesBreakpoint("md")) set((s) => ({ panelOpen: !s.panelOpen }));
                else set((s) => ({ drawer: s.drawer === "tools" ? null : "tools" }));
            },
            toggleInspector: () => {
                if (matchesBreakpoint("xl")) set((s) => ({ inspectorOpen: !s.inspectorOpen }));
                else set((s) => ({ drawer: s.drawer === "inspector" ? null : "inspector" }));
            },
            revealPanelTab: (tab) => {
                if (matchesBreakpoint("md")) set({ panelTab: tab, panelOpen: true, drawer: null });
                else set({ panelTab: tab, drawer: "tools" });
            },
        }),
        {
            name: "developer-workspace",
            version: 1,
            storage: createJSONStorage(() => safeLocalStorage),
            partialize: (s) => ({
                openTabs: s.openTabs,
                sidebarView: s.sidebarView,
                expandedFolders: s.expandedFolders,
                inspectorOpen: s.inspectorOpen,
                panelOpen: s.panelOpen,
                panelHeight: s.panelHeight,
                panelTab: s.panelTab,
            }),
            merge: (persisted, current) => {
                const p = (persisted ?? {}) as Partial<WorkspaceState>;
                const panelTabs: PanelTabId[] = ["terminal", "jira", "ai-workflow", "source-control"];
                return {
                    ...current,
                    openTabs: sanitizeTabs(Array.isArray(p.openTabs) ? p.openTabs : [], (id) => FILE_IDS.has(id)),
                    expandedFolders: Array.isArray(p.expandedFolders)
                        ? sanitizeTabs(p.expandedFolders, (id) => FOLDER_IDS.has(id))
                        : current.expandedFolders,
                    sidebarView:
                        p.sidebarView === null || p.sidebarView === "explorer" || p.sidebarView === "search"
                            ? p.sidebarView
                            : current.sidebarView,
                    inspectorOpen: typeof p.inspectorOpen === "boolean" ? p.inspectorOpen : current.inspectorOpen,
                    panelOpen: typeof p.panelOpen === "boolean" ? p.panelOpen : current.panelOpen,
                    panelHeight:
                        typeof p.panelHeight === "number" && Number.isFinite(p.panelHeight)
                            ? p.panelHeight
                            : current.panelHeight,
                    panelTab: p.panelTab && panelTabs.includes(p.panelTab) ? p.panelTab : current.panelTab,
                };
            },
        }
    )
);

export const resetWorkspaceStore = (): void => {
    useWorkspaceStore.setState({
        openTabs: [],
        ...DEFAULT_LAYOUT,
        settingsOpen: false,
        paletteOpen: false,
        drawer: null,
    });
};
