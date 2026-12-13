import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Link, useNavigate } from "react-router";

import { cn } from "@/shared/utils/cn";

import { complete, MAX_INPUT_LENGTH, type OutputLine } from "../lib/commands";
import { useTerminalStore } from "../model/terminal-store";

function Line({ line }: { line: OutputLine }) {
    switch (line.kind) {
        case "heading":
            return <p className="text-cyan-text">{line.text}</p>;
        case "error":
            return <p className="text-error-text">{line.text}</p>;
        case "hint":
            return <p className="text-fg-muted">{line.text}</p>;
        case "item":
            return (
                <p className="grid grid-cols-[minmax(8rem,auto)_1fr] gap-x-4 pl-2">
                    {line.to ? (
                        <Link to={line.to} className="text-primary-text hover:underline">
                            {line.label}
                        </Link>
                    ) : (
                        <span className="text-fg">{line.label}</span>
                    )}
                    {line.detail && <span className="text-fg-secondary">{line.detail}</span>}
                </p>
            );
        default:
            return <p className="text-fg-secondary">{line.text}</p>;
    }
}

function Prompt() {
    return (
        <span aria-hidden="true" className="shrink-0 select-none">
            <span className="text-success">➜</span> <span className="text-cyan-text">portfolio</span>
        </span>
    );
}

export function Terminal() {
    const navigate = useNavigate();
    const inputId = useId();
    const entries = useTerminalStore((s) => s.entries);
    const history = useTerminalStore((s) => s.history);
    const pending = useTerminalStore((s) => s.pending);
    const run = useTerminalStore((s) => s.run);
    const flush = useTerminalStore((s) => s.flush);
    const [value, setValue] = useState("");
    const [historyIndex, setHistoryIndex] = useState<number | null>(null);
    const logRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (pending === null) return;
        const target = flush();
        if (target) void navigate(target);
    }, [pending, flush, navigate]);

    useEffect(() => {
        const log = logRef.current;
        if (log) log.scrollTop = log.scrollHeight;
    }, [entries]);

    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "ArrowUp" && history.length) {
            event.preventDefault();
            const index = historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
            setHistoryIndex(index);
            setValue(history[index] ?? "");
        } else if (event.key === "ArrowDown" && historyIndex !== null) {
            event.preventDefault();
            const index = historyIndex + 1;
            if (index >= history.length) {
                setHistoryIndex(null);
                setValue("");
            } else {
                setHistoryIndex(index);
                setValue(history[index] ?? "");
            }
        } else if (event.key === "Tab" && !event.shiftKey && value.trim()) {
            const completed = complete(value);
            if (completed !== value) {
                event.preventDefault();
                setValue(completed);
            }
        }
    };

    return (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
        <div
            className="flex h-full flex-col font-mono text-xs leading-relaxed"
            onClick={(event) => {
                if ((event.target as HTMLElement).closest("a")) return;
                if (!window.getSelection()?.toString()) inputRef.current?.focus();
            }}
        >
            <div
                ref={logRef}
                role="log"
                aria-label="Terminal output"
                aria-live="polite"
                // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable region must be keyboard-focusable
                tabIndex={0}
                className="min-h-0 flex-1 overflow-y-auto py-2"
            >
                {entries.map((entry) => (
                    <div key={entry.id} className="mb-2">
                        <p className="flex gap-2">
                            <Prompt />
                            <span className="text-fg">{entry.input}</span>
                        </p>
                        {entry.lines.map((line, i) => (
                            <Line key={i} line={line} />
                        ))}
                    </div>
                ))}
            </div>
            <form
                className="flex items-center gap-2 border-t border-border py-2"
                onSubmit={(event) => {
                    event.preventDefault();
                    run(value);
                    setValue("");
                    setHistoryIndex(null);
                }}
            >
                <Prompt />
                <label htmlFor={inputId} className="sr-only">
                    Terminal command
                </label>
                <input
                    ref={inputRef}
                    id={inputId}
                    value={value}
                    maxLength={MAX_INPUT_LENGTH}
                    onChange={(event) => {
                        setValue(event.target.value);
                    }}
                    onKeyDown={onKeyDown}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    placeholder="type a command, e.g. help"
                    className={cn(
                        "min-w-0 flex-1 bg-transparent text-fg placeholder:text-fg-muted focus-visible:outline-none"
                    )}
                />
            </form>
        </div>
    );
}
