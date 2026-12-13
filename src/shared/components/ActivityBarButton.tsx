import { type ButtonHTMLAttributes, type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

import { Tooltip } from "./Tooltip";

export interface ActivityBarButtonProps extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "aria-label" | "children"
> {
    label: string;
    icon: ReactNode;
    active?: boolean;
}

export function ActivityBarButton({
    label,
    icon,
    active = false,
    className,
    type = "button",
    ...rest
}: ActivityBarButtonProps) {
    return (
        <Tooltip label={label} placement="right">
            <button
                type={type}
                aria-label={label}
                aria-pressed={active}
                className={cn(
                    "relative flex size-11 items-center justify-center rounded-lg transition-base [&_svg]:size-5",
                    "before:absolute before:top-2 before:bottom-2 before:-left-1.5 before:w-0.5 before:rounded-full before:transition-base",
                    active
                        ? "bg-surface-interactive text-fg before:bg-linear-to-b before:from-primary before:to-purple"
                        : "text-fg-muted before:bg-transparent hover:bg-surface hover:text-fg",
                    className
                )}
                {...rest}
            >
                <span aria-hidden="true" className="contents">
                    {icon}
                </span>
            </button>
        </Tooltip>
    );
}
