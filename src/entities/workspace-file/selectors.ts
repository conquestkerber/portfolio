import { type WorkspaceFile, type WorkspaceFolder, type WorkspaceNode } from "./types";

export interface FlatNode {
    node: WorkspaceNode;
    level: number;
    parentId: string | null;
}

export const flattenTree = (nodes: WorkspaceNode[], level = 1, parentId: string | null = null): FlatNode[] =>
    nodes.flatMap((node) => [
        { node, level, parentId },
        ...(node.kind === "folder" ? flattenTree(node.children, level + 1, node.id) : []),
    ]);

export const visibleRows = (
    nodes: WorkspaceNode[],
    expanded: ReadonlySet<string>,
    level = 1,
    parentId: string | null = null
): FlatNode[] =>
    nodes.flatMap((node) => [
        { node, level, parentId },
        ...(node.kind === "folder" && expanded.has(node.id)
            ? visibleRows(node.children, expanded, level + 1, node.id)
            : []),
    ]);

export const allFiles = (nodes: WorkspaceNode[]): WorkspaceFile[] =>
    flattenTree(nodes).flatMap(({ node }) => (node.kind === "file" ? [node] : []));

export const allFolders = (nodes: WorkspaceNode[]): WorkspaceFolder[] =>
    flattenTree(nodes).flatMap(({ node }) => (node.kind === "folder" ? [node] : []));

const normalize = (pathname: string): string => (pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname);

export const findFileByRoute = (nodes: WorkspaceNode[], pathname: string): WorkspaceFile | undefined => {
    const path = normalize(pathname);
    return allFiles(nodes).find((file) => file.route === path);
};

export const findNodeByRoute = (nodes: WorkspaceNode[], pathname: string): WorkspaceNode | undefined => {
    const path = normalize(pathname);
    return findFileByRoute(nodes, path) ?? flattenTree(nodes).find(({ node }) => node.route === path)?.node;
};

export const findNodeById = (nodes: WorkspaceNode[], id: string): WorkspaceNode | undefined =>
    flattenTree(nodes).find(({ node }) => node.id === id)?.node;

export const ancestorIds = (id: string): string[] => {
    const parts = id.replace(/\/$/, "").split("/");
    return parts.slice(0, -1).map((_, i) => `${parts.slice(0, i + 1).join("/")}/`);
};

export const tabLabel = (file: WorkspaceFile): string => {
    const parts = file.id.split("/");
    return parts.length > 1 ? `${parts[0] ?? ""}/${file.name}` : file.name;
};
