import { type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export interface StatusBarItemProps {
    children: ReactNode;
    icon?: ReactNode;
    onClick?: () => void;
    label?: string;
    visibleFrom?: "sm" | "md" | "lg" | "xl";
    className?: string;
}

const visibility = {
    sm: "hidden sm:inline-flex",
    md: "hidden md:inline-flex",
    lg: "hidden lg:inline-flex",
    xl: "hidden xl:inline-flex",
} as const;

export function StatusBarItem({ children, icon, onClick, label, visibleFrom, className }: StatusBarItemProps) {
    const classes = cn(
        visibleFrom ? visibility[visibleFrom] : "inline-flex",
        "h-full items-center gap-1.5 px-2 font-mono text-2xs text-fg-secondary [&_svg]:size-3.5",
        onClick && "transition-base hover:bg-surface-interactive hover:text-fg",
        className
    );
    const content = (
        <>
            {icon && (
                <span aria-hidden="true" className="contents">
                    {icon}
                </span>
            )}
            {children}
        </>
    );
    return onClick ? (
        <button type="button" onClick={onClick} aria-label={label} className={classes}>
            {content}
        </button>
    ) : (
        <span className={classes}>{content}</span>
    );
}
