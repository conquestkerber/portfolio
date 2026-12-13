import { useEffect, useRef } from "react";

import { siteConfig } from "@/content/profile/site";
import { ancestorIds } from "@/entities/workspace-file";

import { useActiveFile, useActiveNode } from "./use-active-node";
import { useWorkspaceStore } from "./workspace-store";

export function useRouteSync(): void {
    const file = useActiveFile();
    const node = useActiveNode();
    const openFile = useWorkspaceStore((s) => s.openFile);
    const expandFolders = useWorkspaceStore((s) => s.expandFolders);
    const previousFileId = useRef<string | null>(null);

    useEffect(() => {
        if (!file) return;
        openFile(file.id, previousFileId.current);
        expandFolders(ancestorIds(file.id));
        previousFileId.current = file.id;
    }, [file, openFile, expandFolders]);

    useEffect(() => {
        document.title =
            node && node.id !== "README.md" ? `${node.title} — ${siteConfig.shortName}` : siteConfig.productName;
    }, [node]);
}
