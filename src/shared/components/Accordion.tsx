import { ChevronDown } from "lucide-react";
import { createContext, use, useId, useState, type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

interface AccordionContextValue {
    isOpen: (value: string) => boolean;
    toggle: (value: string) => void;
    headingLevel: 2 | 3 | 4;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

export interface AccordionProps {
    children: ReactNode;
    type?: "single" | "multiple";
    defaultValue?: string[];
    value?: string[];
    onValueChange?: (value: string[]) => void;
    headingLevel?: 2 | 3 | 4;
    className?: string;
}

export function Accordion({
    children,
    type = "multiple",
    defaultValue = [],
    value,
    onValueChange,
    headingLevel = 3,
    className,
}: AccordionProps) {
    const [internal, setInternal] = useState(defaultValue);
    const open = value ?? internal;

    const toggle = (item: string) => {
        const next = open.includes(item)
            ? open.filter((v) => v !== item)
            : type === "single"
              ? [item]
              : [...open, item];
        if (value === undefined) setInternal(next);
        onValueChange?.(next);
    };

    return (
        <AccordionContext value={{ isOpen: (v) => open.includes(v), toggle, headingLevel }}>
            <div className={cn("flex flex-col gap-2", className)}>{children}</div>
        </AccordionContext>
    );
}

export interface AccordionItemProps {
    value: string;
    title: ReactNode;
    icon?: ReactNode;
    children: ReactNode;
    className?: string;
}

export function AccordionItem({ value, title, icon, children, className }: AccordionItemProps) {
    const context = use(AccordionContext);
    if (!context) throw new Error("AccordionItem must be used inside <Accordion>");
    const id = useId();
    const buttonId = `${id}-trigger`;
    const panelId = `${id}-panel`;
    const open = context.isOpen(value);
    const Heading = `h${String(context.headingLevel)}` as "h2" | "h3" | "h4";

    return (
        <div className={cn("overflow-hidden rounded-card border border-border bg-surface", className)}>
            <Heading className="m-0">
                <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => {
                        context.toggle(value);
                    }}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-fg transition-base hover:bg-surface-interactive focus-visible:outline-offset-[-2px]"
                >
                    {icon && (
                        <span aria-hidden="true" className="flex shrink-0 [&_svg]:size-5">
                            {icon}
                        </span>
                    )}
                    <span className="flex-1">{title}</span>
                    <ChevronDown
                        aria-hidden="true"
                        className={cn("size-4 shrink-0 text-fg-muted transition-base", open && "rotate-180")}
                    />
                </button>
            </Heading>
            <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!open}
                className="border-t border-border px-4 py-3 text-sm text-fg-secondary"
            >
                {children}
            </div>
        </div>
    );
}
