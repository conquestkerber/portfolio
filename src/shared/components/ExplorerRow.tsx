import { ChevronRight } from "lucide-react";
import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/shared/utils/cn";

import { fileKindFromName } from "./file-kind";
import { FileIcon } from "./FileIcon";

export interface ExplorerRowProps extends Omit<HTMLAttributes<HTMLDivElement>, "role"> {
    name: string;
    level: number;
    isFolder?: boolean;
    expanded?: boolean;
    active?: boolean;
    tabIndex?: number;
}

export const ExplorerRow = forwardRef<HTMLDivElement, ExplorerRowProps>(function ExplorerRow(
    { name, level, isFolder = false, expanded = false, active = false, tabIndex = -1, className, ...rest },
    ref
) {
    return (
        <div
            ref={ref}
            role="treeitem"
            aria-level={level}
            aria-expanded={isFolder ? expanded : undefined}
            aria-selected={isFolder ? undefined : active}
            aria-current={active ? "page" : undefined}
            tabIndex={tabIndex}
            style={{ paddingLeft: `${String(0.5 + (level - 1) * 1)}rem` }}
            className={cn(
                "flex h-7 cursor-pointer items-center gap-1.5 rounded-control pr-2 text-sm whitespace-nowrap transition-base select-none focus-visible:outline-offset-[-2px]",
                active ? "bg-primary/20 text-fg" : "text-fg-secondary hover:bg-surface-interactive hover:text-fg",
                className
            )}
            {...rest}
        >
            <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center">
                {isFolder && <ChevronRight className={cn("size-3.5 transition-base", expanded && "rotate-90")} />}
            </span>
            <FileIcon kind={isFolder ? "folder" : fileKindFromName(name)} open={expanded} />
            <span className="truncate">{isFolder ? `${name}/` : name}</span>
        </div>
    );
});
