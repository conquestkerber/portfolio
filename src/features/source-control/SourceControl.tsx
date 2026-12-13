import { ExternalLink, GitBranch } from "lucide-react";
import { Link } from "react-router";

import { siteConfig } from "@/content/profile/site";
import { repositories } from "@/content/workflow/repositories";
import { isSafeExternalUrl } from "@/shared/utils/links";
import { EmptyState } from "@/shared/components";
import { projectPath } from "@/shared/constants/routes";

export function SourceControl() {
    const repos = repositories.filter((r) => isSafeExternalUrl(r.url));

    return (
        <div className="flex h-full flex-col gap-3 py-2 text-sm">
            {repos.length ? (
                <ul className="flex flex-col gap-2">
                    {repos.map((repo) => (
                        <li
                            key={repo.url}
                            className="flex items-start gap-3 rounded-control border border-border bg-surface p-3"
                        >
                            <GitBranch aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-fg-secondary" />
                            <div className="min-w-0">
                                <a
                                    href={repo.url}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="inline-flex items-center gap-1 font-medium text-primary-text hover:underline"
                                >
                                    {repo.name} <ExternalLink aria-hidden="true" className="size-3.5" />
                                    <span className="sr-only">(opens in a new tab)</span>
                                </a>
                                <p className="text-fg-secondary">{repo.description}</p>
                                {repo.projectId && (
                                    <Link
                                        to={projectPath(repo.projectId)}
                                        className="text-xs text-fg-muted hover:underline"
                                    >
                                        View case study
                                    </Link>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <EmptyState
                    className="py-4"
                    icon={<GitBranch />}
                    title="No public repositories yet"
                    description="Links to confirmed public repositories will appear here. Commit history and statistics are never simulated."
                />
            )}
            <p className="font-mono text-2xs text-fg-muted">
                Developer Workspace v{siteConfig.version} ·{" "}
                <Link to={projectPath("developer-portfolio")} className="hover:underline">
                    architecture & decisions
                </Link>
            </p>
        </div>
    );
}
