import { Search, X } from "lucide-react";
import { useId, type InputHTMLAttributes, type Ref } from "react";

import { cn } from "@/shared/utils/cn";

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
    label: string;
    hideLabel?: boolean;
    value: string;
    onValueChange: (value: string) => void;
    shortcut?: string;
    ref?: Ref<HTMLInputElement>;
}

export function SearchInput({
    label,
    hideLabel = true,
    value,
    onValueChange,
    shortcut,
    className,
    id,
    ref,
    ...rest
}: SearchInputProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
        <div className={cn("flex flex-col gap-1.5", className)}>
            <label htmlFor={inputId} className={cn("text-xs font-medium text-fg-secondary", hideLabel && "sr-only")}>
                {label}
            </label>
            <div className="relative flex items-center">
                <Search aria-hidden="true" className="pointer-events-none absolute left-3 size-4 text-fg-muted" />
                <input
                    ref={ref}
                    id={inputId}
                    type="search"
                    value={value}
                    onChange={(event) => {
                        onValueChange(event.target.value);
                    }}
                    className="h-9 w-full rounded-control border border-border bg-sidebar pr-16 pl-9 text-sm text-fg transition-base placeholder:text-fg-muted hover:border-border-strong focus-visible:border-primary focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
                    {...rest}
                />
                <div className="absolute right-2 flex items-center gap-1">
                    {value ? (
                        <button
                            type="button"
                            aria-label="Clear search"
                            onClick={() => {
                                onValueChange("");
                            }}
                            className="inline-flex size-6 items-center justify-center rounded text-fg-muted hover:bg-surface-interactive hover:text-fg"
                        >
                            <X aria-hidden="true" className="size-3.5" />
                        </button>
                    ) : (
                        shortcut && (
                            <kbd className="rounded border border-border px-1.5 font-mono text-2xs text-fg-muted">
                                {shortcut}
                            </kbd>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}
