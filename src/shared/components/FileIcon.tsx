import { Atom, Braces, FileText, FileType, Folder, FolderOpen, type LucideIcon } from "lucide-react";

import { cn } from "@/shared/utils/cn";

import { type FileKind } from "./file-kind";

const icons: Record<Exclude<FileKind, "folder">, { icon: LucideIcon; color: string }> = {
    md: { icon: FileText, color: "text-primary-text" },
    tsx: { icon: Atom, color: "text-cyan-text" },
    ts: { icon: Braces, color: "text-primary-text" },
    json: { icon: Braces, color: "text-warning" },
    pdf: { icon: FileType, color: "text-error-text" },
};

export interface FileIconProps {
    kind: FileKind;
    open?: boolean;
    className?: string;
}

export function FileIcon({ kind, open = false, className }: FileIconProps) {
    if (kind === "folder") {
        const Icon = open ? FolderOpen : Folder;
        return <Icon aria-hidden="true" className={cn("size-4 shrink-0 text-warning", className)} />;
    }
    const { icon: Icon, color } = icons[kind];
    return <Icon aria-hidden="true" className={cn("size-4 shrink-0", color, className)} />;
}
