import { type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export interface PanelTabProps {
    id: string;
    label: string;
    icon?: ReactNode;
    active: boolean;
    controls: string;
    onSelect: () => void;
}

export function PanelTab({ id, label, icon, active, controls, onSelect }: PanelTabProps) {
    return (
        <button
            id={id}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={controls}
            tabIndex={active ? 0 : -1}
            onClick={onSelect}
            className={cn(
                "relative inline-flex h-full shrink-0 items-center gap-2 px-3 text-xs font-medium tracking-wide whitespace-nowrap uppercase transition-base [&_svg]:size-3.5",
                "after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full",
                active ? "text-fg after:bg-cyan" : "text-fg-muted hover:text-fg-secondary"
            )}
        >
            {icon && <span aria-hidden="true">{icon}</span>}
            {label}
        </button>
    );
}
