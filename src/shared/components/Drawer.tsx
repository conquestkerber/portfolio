import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export type DrawerSide = "left" | "right" | "bottom";

export interface DrawerProps {
    open: boolean;
    onClose: () => void;
    title: string;
    side: DrawerSide;
    children: ReactNode;
    titleIcon?: ReactNode;
    className?: string;
}

const placement: Record<DrawerSide, string> = {
    left: "mr-auto h-dvh max-h-dvh w-[min(20rem,88vw)] border-r",
    right: "ml-auto h-dvh max-h-dvh w-[min(22rem,92vw)] border-l",
    bottom: "mt-auto h-[75dvh] max-h-[75dvh] w-full max-w-none rounded-t-card border-t",
};

export function Drawer({ open, onClose, title, side, children, titleIcon, className }: DrawerProps) {
    const ref = useRef<HTMLDialogElement>(null);
    const titleId = useId();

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
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
            className={cn(
                "m-0 border-border bg-sidebar p-0 text-fg shadow-popover backdrop:bg-app/70 backdrop:backdrop-blur-sm",
                placement[side],
                className
            )}
        >
            {open && (
                <div className="flex h-full flex-col">
                    <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-border pr-2 pl-4">
                        <h2
                            id={titleId}
                            className="flex items-center gap-2 text-2xs font-semibold tracking-wider text-fg-secondary uppercase [&_svg]:size-4"
                        >
                            {titleIcon && <span aria-hidden="true">{titleIcon}</span>}
                            {title}
                        </h2>
                        <button
                            type="button"
                            aria-label={`Close ${title.toLowerCase()}`}
                            onClick={onClose}
                            className="inline-flex size-10 items-center justify-center rounded-control text-fg-muted transition-base hover:bg-surface-interactive hover:text-fg"
                        >
                            <X aria-hidden="true" className="size-5" />
                        </button>
                    </div>
                    <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
                </div>
            )}
        </dialog>
    );
}
