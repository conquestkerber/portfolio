import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router";

import { explorerTree, WORKSPACE_ROOT_NAME } from "@/content/workspace/explorer-tree";
import { useActiveFile, useWorkspaceStore } from "@/features/workspace";
import { visibleRows, type FlatNode } from "@/entities/workspace-file";
import { ExplorerRow } from "@/shared/components";

export function ExplorerTree() {
    const navigate = useNavigate();
    const activeFile = useActiveFile();
    const expandedFolders = useWorkspaceStore((s) => s.expandedFolders);
    const toggleFolder = useWorkspaceStore((s) => s.toggleFolder);

    const rows = useMemo(() => visibleRows(explorerTree, new Set(expandedFolders)), [expandedFolders]);
    const [focusedId, setFocusedId] = useState<string | null>(null);
    const rowRefs = useRef(new Map<string, HTMLDivElement>());
    const shouldFocus = useRef(false);

    const tabStopId =
        (focusedId && rows.some((r) => r.node.id === focusedId) ? focusedId : null) ??
        (activeFile && rows.some((r) => r.node.id === activeFile.id) ? activeFile.id : null) ??
        rows[0]?.node.id;

    useEffect(() => {
        if (shouldFocus.current && tabStopId) {
            rowRefs.current.get(tabStopId)?.focus();
            shouldFocus.current = false;
        }
    }, [tabStopId]);

    const focusRow = (id: string | undefined) => {
        if (!id) return;
        shouldFocus.current = true;
        setFocusedId(id);
        rowRefs.current.get(id)?.focus();
    };

    const activate = ({ node }: FlatNode) => {
        setFocusedId(node.id);
        if (node.kind === "folder") toggleFolder(node.id);
        else void navigate(node.route);
    };

    const onKeyDown = (event: KeyboardEvent<HTMLDivElement>, row: FlatNode, index: number) => {
        const { node } = row;
        const isExpanded = node.kind === "folder" && expandedFolders.includes(node.id);
        switch (event.key) {
            case "ArrowDown":
                focusRow(rows[index + 1]?.node.id);
                break;
            case "ArrowUp":
                focusRow(rows[index - 1]?.node.id);
                break;
            case "Home":
                focusRow(rows[0]?.node.id);
                break;
            case "End":
                focusRow(rows.at(-1)?.node.id);
                break;
            case "ArrowRight":
                if (node.kind !== "folder") return;
                if (isExpanded) focusRow(rows[index + 1]?.node.id);
                else toggleFolder(node.id);
                break;
            case "ArrowLeft":
                if (isExpanded) toggleFolder(node.id);
                else focusRow(row.parentId ?? undefined);
                break;
            case "Enter":
            case " ":
                activate(row);
                break;
            default:
                return;
        }
        event.preventDefault();
    };

    return (
        <div role="tree" aria-label={`${WORKSPACE_ROOT_NAME} files`} className="flex flex-col gap-px">
            {rows.map((row, index) => {
                const siblings = rows.filter((r) => r.parentId === row.parentId);
                return (
                    <ExplorerRow
                        key={row.node.id}
                        ref={(el) => {
                            if (el) rowRefs.current.set(row.node.id, el);
                            else rowRefs.current.delete(row.node.id);
                        }}
                        name={row.node.name}
                        title={row.node.title}
                        level={row.level}
                        isFolder={row.node.kind === "folder"}
                        expanded={row.node.kind === "folder" && expandedFolders.includes(row.node.id)}
                        active={row.node.id === activeFile?.id}
                        aria-setsize={siblings.length}
                        aria-posinset={siblings.indexOf(row) + 1}
                        tabIndex={row.node.id === tabStopId ? 0 : -1}
                        onClick={() => {
                            activate(row);
                        }}
                        onFocus={() => {
                            setFocusedId(row.node.id);
                        }}
                        onKeyDown={(event) => {
                            onKeyDown(event, row, index);
                        }}
                    />
                );
            })}
        </div>
    );
}
