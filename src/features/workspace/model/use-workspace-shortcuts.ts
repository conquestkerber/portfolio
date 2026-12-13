import { useEffect } from "react";

import { useWorkspaceStore } from "./workspace-store";

export const WORKSPACE_SHORTCUTS = [
    { keys: "Ctrl / ⌘ + K", description: "Open the command palette" },
    { keys: "Ctrl / ⌘ + B", description: "Toggle the explorer sidebar" },
    { keys: "Ctrl / ⌘ + `", description: "Toggle the developer tools panel" },
    { keys: "Delete", description: "Close the focused editor tab" },
] as const;

export function useWorkspaceShortcuts(): void {
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return;
            const state = useWorkspaceStore.getState();
            if (event.key.toLowerCase() === "k") {
                event.preventDefault();
                state.setPaletteOpen(!state.paletteOpen);
            } else if (event.key.toLowerCase() === "b") {
                event.preventDefault();
                state.toggleExplorer();
            } else if (event.code === "Backquote") {
                event.preventDefault();
                state.togglePanel();
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, []);
}
