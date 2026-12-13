import { cloneElement, useEffect, useId, useState, type ReactElement, type SyntheticEvent } from "react";

import { cn } from "@/shared/utils/cn";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

interface TriggerProps {
    "aria-label"?: string;
    "aria-describedby"?: string;
    onMouseEnter?: (event: SyntheticEvent) => void;
    onMouseLeave?: (event: SyntheticEvent) => void;
    onFocus?: (event: SyntheticEvent) => void;
    onBlur?: (event: SyntheticEvent) => void;
}

export interface TooltipProps {
    label: string;
    children: ReactElement<TriggerProps>;
    placement?: TooltipPlacement;
    delay?: number;
}

const placements: Record<TooltipPlacement, string> = {
    top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
    bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
    left: "right-full top-1/2 mr-2 -translate-y-1/2",
    right: "left-full top-1/2 ml-2 -translate-y-1/2",
};

export function Tooltip({ label, children, placement = "top", delay = 300 }: TooltipProps) {
    const id = useId();
    const [hovered, setHovered] = useState(false);
    const [hoverReady, setHoverReady] = useState(false);
    const [focused, setFocused] = useState(false);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        if (!hovered) return;
        const timer = window.setTimeout(() => {
            setHoverReady(true);
        }, delay);
        return () => {
            window.clearTimeout(timer);
        };
    }, [hovered, delay]);

    const open = !dismissed && (focused || (hovered && hoverReady));

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setDismissed(true);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    const { props } = children;
    const describes = props["aria-label"] !== label;

    const trigger = cloneElement(children, {
        ...(describes && open ? { "aria-describedby": id } : {}),
        onMouseEnter: (event: SyntheticEvent) => {
            props.onMouseEnter?.(event);
            setDismissed(false);
            setHovered(true);
        },
        onMouseLeave: (event: SyntheticEvent) => {
            props.onMouseLeave?.(event);
            setHovered(false);
            setHoverReady(false);
        },
        onFocus: (event: SyntheticEvent) => {
            props.onFocus?.(event);
            setDismissed(false);
            setFocused(true);
        },
        onBlur: (event: SyntheticEvent) => {
            props.onBlur?.(event);
            setFocused(false);
        },
    });

    return (
        <span className="relative inline-flex">
            {trigger}
            {open && (
                <span
                    id={id}
                    role="tooltip"
                    className={cn(
                        "pointer-events-none absolute z-50 rounded-control bg-surface-interactive px-2 py-1 text-xs whitespace-nowrap text-fg shadow-popover",
                        placements[placement]
                    )}
                >
                    {label}
                </span>
            )}
        </span>
    );
}
