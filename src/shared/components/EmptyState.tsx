import { Inbox } from "lucide-react";
import { type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

interface EmptyStateProps {
    title: string;
    description?: ReactNode;
    icon?: ReactNode;
    action?: ReactNode;
    className?: string;
}

export function EmptyState({ title, description, icon = <Inbox />, action, className }: EmptyStateProps) {
    return (
        <div
            className={cn(
                "flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-border px-6 py-10 text-center",
                className
            )}
        >
            <span aria-hidden="true" className="text-fg-muted [&_svg]:size-8">
                {icon}
            </span>
            <p className="font-medium text-fg">{title}</p>
            {description && <div className="max-w-sm text-sm text-fg-secondary">{description}</div>}
            {action}
        </div>
    );
}
