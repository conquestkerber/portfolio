import { type HTMLAttributes } from "react";

import { cn } from "@/shared/utils/cn";

export type BadgeTone = "neutral" | "primary" | "purple" | "success" | "warning" | "danger";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: BadgeTone;
    dot?: boolean;
}

const tones: Record<BadgeTone, string> = {
    neutral: "bg-surface-interactive text-fg-secondary",
    primary: "bg-primary/15 text-primary-text",
    purple: "bg-purple/15 text-purple-text",
    success: "bg-success/15 text-success",
    warning: "bg-warning/15 text-warning",
    danger: "bg-error/15 text-error-text",
};

export function Badge({ tone = "neutral", dot = false, className, children, ...rest }: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-2xs font-medium whitespace-nowrap",
                tones[tone],
                className
            )}
            {...rest}
        >
            {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
            {children}
        </span>
    );
}
