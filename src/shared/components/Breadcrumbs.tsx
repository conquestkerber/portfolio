import { ChevronRight } from "lucide-react";
import { Fragment } from "react";
import { Link } from "react-router";

import { cn } from "@/shared/utils/cn";

export interface BreadcrumbItem {
    label: string;
    to?: string;
}

export interface BreadcrumbsProps {
    items: BreadcrumbItem[];
    className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
    return (
        <nav aria-label="Breadcrumb" className={cn("min-w-0", className)}>
            <ol className="flex min-w-0 items-center gap-1 font-mono text-xs text-fg-muted">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;
                    return (
                        <Fragment key={`${item.label}-${String(index)}`}>
                            <li className="min-w-0 truncate">
                                {item.to && !isLast ? (
                                    <Link
                                        to={item.to}
                                        className="inline-flex min-h-6 items-center hover:text-fg hover:underline"
                                    >
                                        {item.label}
                                    </Link>
                                ) : (
                                    <span
                                        aria-current={isLast ? "page" : undefined}
                                        className={cn(isLast && "text-fg-secondary")}
                                    >
                                        {item.label}
                                    </span>
                                )}
                            </li>
                            {!isLast && (
                                <li aria-hidden="true" className="shrink-0">
                                    <ChevronRight className="size-3" />
                                </li>
                            )}
                        </Fragment>
                    );
                })}
            </ol>
        </nav>
    );
}
