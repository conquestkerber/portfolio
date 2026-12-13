import { type ButtonHTMLAttributes, type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

import { Tooltip, type TooltipPlacement } from "./Tooltip";

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "children"> {
    label: string;
    icon: ReactNode;
    size?: "sm" | "md" | "lg";
    pressed?: boolean;
    tooltip?: boolean;
    tooltipPlacement?: TooltipPlacement;
}

const sizes = {
    sm: "size-6 [&_svg]:size-3.5",
    md: "size-8 [&_svg]:size-4",
    lg: "size-10 [&_svg]:size-5",
} as const;

export function IconButton({
    label,
    icon,
    size = "md",
    pressed,
    tooltip = true,
    tooltipPlacement = "bottom",
    className,
    type = "button",
    ...rest
}: IconButtonProps) {
    const button = (
        <button
            type={type}
            aria-label={label}
            aria-pressed={pressed}
            className={cn(
                "inline-flex shrink-0 items-center justify-center rounded-control text-fg-secondary transition-base hover:bg-surface-interactive hover:text-fg disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-surface-interactive aria-pressed:text-fg",
                sizes[size],
                className
            )}
            {...rest}
        >
            <span aria-hidden="true" className="contents">
                {icon}
            </span>
        </button>
    );

    return tooltip ? (
        <Tooltip label={label} placement={tooltipPlacement}>
            {button}
        </Tooltip>
    ) : (
        button
    );
}
