import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";

import { explorerTree } from "@/content/workspace/explorer-tree";
import { useActiveFile } from "@/features/workspace";
import { allFiles } from "@/entities/workspace-file";
import { EmptyState, FileIcon, fileKindFromName, SearchInput } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

import { searchFiles } from "../lib/search-files";

export function SearchView() {
    const [query, setQuery] = useState("");
    const activeFile = useActiveFile();
    const files = useMemo(() => allFiles(explorerTree), []);
    const results = useMemo(() => searchFiles(files, query), [files, query]);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    return (
        <div className="flex flex-col gap-3">
            <SearchInput
                label="Search workspace files"
                placeholder="Search files…"
                value={query}
                onValueChange={setQuery}
                ref={inputRef}
            />
            <p className="px-1 text-2xs text-fg-muted" aria-live="polite">
                {results.length} {results.length === 1 ? "file" : "files"}
            </p>
            {results.length ? (
                <ul className="flex flex-col gap-px">
                    {results.map((file) => (
                        <li key={file.id}>
                            <Link
                                to={file.route}
                                aria-current={file.id === activeFile?.id ? "page" : undefined}
                                className={cn(
                                    "flex items-start gap-2 rounded-control px-2 py-1.5 text-sm transition-base",
                                    file.id === activeFile?.id
                                        ? "bg-primary/20 text-fg"
                                        : "text-fg-secondary hover:bg-surface-interactive hover:text-fg"
                                )}
                            >
                                <FileIcon kind={fileKindFromName(file.name)} className="mt-0.5" />
                                <span className="min-w-0">
                                    <span className="block truncate">{file.name}</span>
                                    <span className="block truncate font-mono text-2xs text-fg-muted">{file.id}</span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState title="No matching files" description="Try a different name, e.g. “tyllo” or “skills”." />
            )}
        </div>
    );
}
