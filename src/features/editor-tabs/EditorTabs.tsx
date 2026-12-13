import { PanelRight } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { useNavigate } from "react-router";

import { explorerTree } from "@/content/workspace/explorer-tree";
import { useActiveFile, useWorkspaceStore } from "@/features/workspace";
import { findNodeById, tabLabel } from "@/entities/workspace-file";
import { EditorTab, IconButton } from "@/shared/components";
import { ROUTES } from "@/shared/constants/routes";
import { useBreakpoint } from "@/shared/hooks/use-breakpoint";
import { revealWithin } from "@/shared/utils/scroll";

import { EDITOR_PANEL_ID, editorTabDomId } from "./ids";

export function EditorTabs() {
    const navigate = useNavigate();
    const activeFile = useActiveFile();
    const openTabs = useWorkspaceStore((s) => s.openTabs);
    const closeFile = useWorkspaceStore((s) => s.closeFile);
    const inspectorOpen = useWorkspaceStore((s) => s.inspectorOpen);
    const toggleInspector = useWorkspaceStore((s) => s.toggleInspector);
    const drawer = useWorkspaceStore((s) => s.drawer);
    const inspectorVisible = useBreakpoint("xl") ? inspectorOpen : drawer === "inspector";
    const listRef = useRef<HTMLDivElement>(null);
    const focusAfterClose = useRef(false);

    useEffect(() => {
        if (!activeFile) return;
        const tab = document.getElementById(editorTabDomId(activeFile.id));
        if (!tab) return;
        if (listRef.current) revealWithin(listRef.current, tab);
        if (focusAfterClose.current) {
            tab.focus();
            focusAfterClose.current = false;
        }
    }, [activeFile, openTabs]);

    const files = openTabs.flatMap((id) => {
        const node = findNodeById(explorerTree, id);
        return node?.kind === "file" ? [node] : [];
    });

    const close = (id: string) => {
        const wasFocused = document.activeElement?.id === editorTabDomId(id);
        const next = closeFile(id, activeFile?.id ?? null);
        if (id !== activeFile?.id) return;
        focusAfterClose.current = wasFocused;
        const nextNode = next ? findNodeById(explorerTree, next) : undefined;
        void navigate(nextNode?.kind === "file" ? nextNode.route : ROUTES.home);
    };

    const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "Home" && event.key !== "End")
            return;
        const index = files.findIndex((f) => f.id === activeFile?.id);
        const target =
            event.key === "Home"
                ? files[0]
                : event.key === "End"
                  ? files.at(-1)
                  : files[(index + (event.key === "ArrowRight" ? 1 : -1) + files.length) % files.length];
        if (!target) return;
        event.preventDefault();
        focusAfterClose.current = true;
        void navigate(target.route);
    };

    return (
        <div className="flex h-tabbar shrink-0 items-stretch border-b border-border bg-sidebar">
            {/* eslint-disable-next-line jsx-a11y/interactive-supports-focus */}
            <div
                ref={listRef}
                role="tablist"
                aria-label="Open editors"
                onKeyDown={onKeyDown}
                className="flex min-w-0 flex-1 items-stretch overflow-x-auto [scrollbar-width:none]"
            >
                {files.map((file) => (
                    <EditorTab
                        key={file.id}
                        id={editorTabDomId(file.id)}
                        label={tabLabel(file)}
                        controls={EDITOR_PANEL_ID}
                        active={file.id === activeFile?.id}
                        onSelect={() => {
                            void navigate(file.route);
                        }}
                        onClose={() => {
                            close(file.id);
                        }}
                    />
                ))}
            </div>
            <div className="flex items-center px-2">
                <IconButton
                    label={inspectorVisible ? "Hide context inspector" : "Show context inspector"}
                    icon={<PanelRight />}
                    pressed={inspectorVisible}
                    size="sm"
                    tooltipPlacement="left"
                    onClick={toggleInspector}
                />
            </div>
        </div>
    );
}
