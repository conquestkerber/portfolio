import { type WorkspaceFile } from "@/entities/workspace-file";

export const searchFiles = (files: WorkspaceFile[], query: string): WorkspaceFile[] => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return files;
    return files.filter((file) => {
        const haystack = `${file.id} ${file.title}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
    });
};
