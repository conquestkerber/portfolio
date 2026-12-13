import { ExternalLink as ExternalLinkIcon } from "lucide-react";

import { cn } from "@/shared/utils/cn";
import { validLinks, type ExternalLink } from "@/shared/utils/links";

interface ExternalLinksProps {
    links: readonly ExternalLink[] | undefined;
    className?: string;
}

export function ExternalLinks({ links, className }: ExternalLinksProps) {
    const items = validLinks(links);
    if (items.length === 0) return null;
    return (
        <ul className={cn("flex flex-wrap gap-x-5 gap-y-2", className)}>
            {items.map((link) => (
                <li key={link.url}>
                    <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-primary-text hover:underline"
                    >
                        {link.label} <ExternalLinkIcon aria-hidden="true" className="size-3.5" />
                        <span className="sr-only">(opens in a new tab)</span>
                    </a>
                </li>
            ))}
        </ul>
    );
}
