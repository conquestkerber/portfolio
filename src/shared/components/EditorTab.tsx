import { X } from "lucide-react";
import { type KeyboardEvent } from "react";

import { cn } from "@/shared/utils/cn";

import { fileKindFromName } from "./file-kind";
import { FileIcon } from "./FileIcon";

export interface EditorTabProps {
    id: string;
    label: string;
    active: boolean;
    controls: string;
    onSelect: () => void;
    onClose?: (() => void) | undefined;
}

export function EditorTab({ id, label, active, controls, onSelect, onClose }: EditorTabProps) {
    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (onClose && (event.key === "Delete" || event.key === "Backspace")) {
            event.preventDefault();
            onClose();
        }
    };

    return (
        <div
            role="presentation"
            className={cn(
                "group relative flex h-full shrink-0 items-center border-r border-border transition-base",
                "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5",
                active
                    ? "bg-workspace text-fg after:bg-linear-to-r after:from-primary after:to-purple"
                    : "bg-sidebar text-fg-secondary hover:bg-surface hover:text-fg"
            )}
        >
            <button
                id={id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={controls}
                aria-keyshortcuts={onClose ? "Delete" : undefined}
                tabIndex={active ? 0 : -1}
                onClick={onSelect}
                onKeyDown={handleKeyDown}
                className={cn(
                    "flex h-full items-center gap-2 pl-3 text-sm whitespace-nowrap focus-visible:outline-offset-[-2px]",
                    onClose ? "pr-1" : "pr-3"
                )}
            >
                <FileIcon kind={fileKindFromName(label)} />
                {label}
            </button>
            {onClose && (
                <button
                    type="button"
                    tabIndex={-1}
                    // A tablist may only own tabs, so the × is pointer-only; keyboard users close with Delete.
                    aria-hidden="true"
                    title={`Close ${label}`}
                    aria-label={`Close ${label}`}
                    onClick={onClose}
                    className={cn(
                        "mr-2 rounded p-0.5 text-fg-muted transition-base hover:bg-surface-interactive hover:text-fg",
                        !active && "opacity-0 group-focus-within:opacity-100 group-hover:opacity-100"
                    )}
                >
                    <X aria-hidden="true" className="size-3.5" />
                </button>
            )}
        </div>
    );
}
