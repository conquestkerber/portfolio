import { type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export interface SectionHeaderProps {
    title: string;
    level?: 1 | 2 | 3;
    eyebrow?: string;
    description?: ReactNode;
    action?: ReactNode;
    id?: string;
    className?: string;
}

const titleSizes = {
    1: "text-3xl sm:text-4xl font-bold",
    2: "text-xl sm:text-2xl font-semibold",
    3: "text-lg font-semibold",
};

export function SectionHeader({ title, level = 2, eyebrow, description, action, id, className }: SectionHeaderProps) {
    const Heading = `h${level}` as const;
    return (
        <header className={cn("flex flex-wrap items-end justify-between gap-x-6 gap-y-2", className)}>
            <div className="min-w-0">
                {eyebrow && <p className="mb-1 font-mono text-xs text-fg-muted">{eyebrow}</p>}
                <Heading id={id} className={cn("tracking-tight text-fg", titleSizes[level])}>
                    {title}
                </Heading>
                {description && <div className="mt-2 max-w-2xl text-sm text-fg-secondary">{description}</div>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
        </header>
    );
}
