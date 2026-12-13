import { Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router";

import { useTerminalStore } from "@/features/terminal";
import { useWorkspaceStore } from "@/features/workspace";
import { cn } from "@/shared/utils/cn";

import { PALETTE_GROUPS, paletteItems, searchPalette, type PaletteItem } from "./palette-items";

export function CommandPalette() {
    const open = useWorkspaceStore((s) => s.paletteOpen);
    const setOpen = useWorkspaceStore((s) => s.setPaletteOpen);
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
        <dialog
            ref={dialogRef}
            aria-label="Command palette"
            onCancel={(event) => {
                event.preventDefault();
                setOpen(false);
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) setOpen(false);
            }}
            className="mx-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl rounded-card border border-border bg-surface p-0 text-fg shadow-popover backdrop:bg-app/70 backdrop:backdrop-blur-sm"
        >
            {open && <PaletteContent />}
        </dialog>
    );
}

function PaletteContent() {
    const setOpen = useWorkspaceStore((s) => s.setPaletteOpen);
    const showPanelTab = useWorkspaceStore((s) => s.revealPanelTab);
    const runCommand = useTerminalStore((s) => s.run);
    const navigate = useNavigate();
    const id = useId();
    const inputRef = useRef<HTMLInputElement>(null);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);

    const results = useMemo(() => searchPalette(paletteItems, query), [query]);
    const active = results[Math.min(activeIndex, results.length - 1)];

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        if (active) document.getElementById(`${id}-${active.id}`)?.scrollIntoView({ block: "nearest" });
    }, [active, id]);

    const select = (item: PaletteItem) => {
        setOpen(false);
        if (item.action.type === "navigate") {
            void navigate(item.action.to);
        } else {
            showPanelTab("terminal");
            runCommand(item.action.command);
        }
    };

    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
        } else if (event.key === "Enter" && active) {
            event.preventDefault();
            select(active);
        }
    };

    const listboxId = `${id}-listbox`;

    return (
        <>
            <div className="flex items-center gap-2 border-b border-border px-3">
                <Search aria-hidden="true" className="size-4 text-fg-muted" />
                <input
                    ref={inputRef}
                    role="combobox"
                    aria-expanded="true"
                    aria-controls={listboxId}
                    aria-activedescendant={active ? `${id}-${active.id}` : undefined}
                    aria-autocomplete="list"
                    aria-label="Search pages, projects, skills and commands"
                    placeholder="Search pages, projects, skills and commands…"
                    value={query}
                    onChange={(event) => {
                        setQuery(event.target.value);
                        setActiveIndex(0);
                    }}
                    onKeyDown={onKeyDown}
                    className="h-12 min-w-0 flex-1 bg-transparent text-sm placeholder:text-fg-muted focus-visible:outline-none"
                />
                <kbd className="rounded border border-border px-1.5 font-mono text-2xs text-fg-muted">Esc</kbd>
            </div>
            <div id={listboxId} role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-1.5">
                {results.length === 0 && (
                    <p className="px-3 py-6 text-center text-sm text-fg-secondary">No results for “{query}”.</p>
                )}
                {PALETTE_GROUPS.map((group) => {
                    const items = results.filter((r) => r.group === group);
                    if (!items.length) return null;
                    return (
                        <div key={group} role="group" aria-labelledby={`${id}-g-${group}`}>
                            <p
                                id={`${id}-g-${group}`}
                                className="px-2.5 pt-2 pb-1 text-2xs font-semibold tracking-wider text-fg-muted uppercase"
                            >
                                {group}
                            </p>
                            {items.map((item) => {
                                const selected = item.id === active?.id;
                                return (
                                    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
                                    <div
                                        key={item.id}
                                        id={`${id}-${item.id}`}
                                        role="option"
                                        aria-selected={selected}
                                        tabIndex={-1}
                                        onMouseMove={() => {
                                            setActiveIndex(results.indexOf(item));
                                        }}
                                        onClick={() => {
                                            select(item);
                                        }}
                                        className={cn(
                                            "flex cursor-pointer items-center justify-between gap-3 rounded-control px-2.5 py-2 text-sm",
                                            selected ? "bg-primary/20 text-fg" : "text-fg-secondary"
                                        )}
                                    >
                                        <span className="truncate">{item.label}</span>
                                        <span
                                            className={cn(
                                                "shrink-0 truncate font-mono text-2xs",
                                                selected ? "text-fg-secondary" : "text-fg-muted"
                                            )}
                                        >
                                            {item.hint}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}
            </div>
        </>
    );
}
