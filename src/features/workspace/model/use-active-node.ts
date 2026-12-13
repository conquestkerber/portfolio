import { useLocation } from "react-router";

import { explorerTree } from "@/content/workspace/explorer-tree";
import { findFileByRoute, findNodeByRoute, type WorkspaceFile, type WorkspaceNode } from "@/entities/workspace-file";

export function useActiveNode(): WorkspaceNode | undefined {
    const { pathname } = useLocation();
    return findNodeByRoute(explorerTree, pathname);
}

export function useActiveFile(): WorkspaceFile | undefined {
    const { pathname } = useLocation();
    return findFileByRoute(explorerTree, pathname);
}
