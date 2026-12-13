export type FileKind = "md" | "tsx" | "ts" | "json" | "pdf" | "folder";

const FILE_KINDS = new Set<string>(["md", "tsx", "ts", "json", "pdf"]);

export const fileKindFromName = (name: string): FileKind => {
    if (name.endsWith("/")) return "folder";
    const ext = name.split(".").pop()?.toLowerCase() ?? "";
    return FILE_KINDS.has(ext) ? (ext as FileKind) : "md";
};
