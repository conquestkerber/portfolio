import { type HTMLAttributes } from "react";

import { cn } from "@/shared/utils/cn";

export interface CardProps extends HTMLAttributes<HTMLElement> {
    as?: "div" | "article" | "section" | "li";
    interactive?: boolean;
    padding?: "none" | "sm" | "md";
}

const paddings = { none: "", sm: "p-3", md: "p-5" } as const;

export function Card({ as: Component = "div", interactive = false, padding = "md", className, ...rest }: CardProps) {
    return (
        <Component
            className={cn(
                "relative rounded-card border border-border bg-surface shadow-card",
                paddings[padding],
                interactive &&
                    "transition-base focus-within:border-border-strong hover:-translate-y-0.5 hover:border-border-strong",
                className
            )}
            {...rest}
        />
    );
}
