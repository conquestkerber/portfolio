import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export interface DialogProps {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string | undefined;
    children?: ReactNode;
    footer?: ReactNode;
    size?: "sm" | "md" | "lg";
    className?: string;
}

const sizes = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-3xl" } as const;

export function Dialog({ open, onClose, title, description, children, footer, size = "md", className }: DialogProps) {
    const ref = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    const descriptionId = useId();

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
        <dialog
            ref={ref}
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
            className={cn(
                "m-auto w-[calc(100%-2rem)] rounded-card border border-border bg-surface p-0 text-fg shadow-popover backdrop:bg-app/70 backdrop:backdrop-blur-sm",
                sizes[size],
                className
            )}
        >
            <div className="flex flex-col gap-4 p-6">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 id={titleId} className="text-lg font-semibold">
                            {title}
                        </h2>
                        {description && (
                            <p id={descriptionId} className="mt-1 text-sm text-fg-secondary">
                                {description}
                            </p>
                        )}
                    </div>
                    <button
                        type="button"
                        aria-label="Close dialog"
                        onClick={onClose}
                        className="rounded-control p-1 text-fg-muted transition-base hover:bg-surface-interactive hover:text-fg"
                    >
                        <X aria-hidden="true" className="size-4" />
                    </button>
                </div>
                {children && <div className="text-sm text-fg-secondary">{children}</div>}
                {footer && <div className="flex justify-end gap-2">{footer}</div>}
            </div>
        </dialog>
    );
}
