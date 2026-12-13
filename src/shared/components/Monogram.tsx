import { type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

import { accentVar, type Accent } from "./accents";

export interface MonogramProps {
    accent: Accent;
    children: ReactNode;
    className?: string;
}

export function Monogram({ accent, children, className }: MonogramProps) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                "inline-flex size-10 shrink-0 items-center justify-center rounded-lg border font-bold text-fg [&_svg]:size-5",
                className
            )}
            style={{
                backgroundColor: `color-mix(in oklab, ${accentVar(accent)} 28%, transparent)`,
                borderColor: `color-mix(in oklab, ${accentVar(accent)} 55%, transparent)`,
            }}
        >
            {children}
        </span>
    );
}
