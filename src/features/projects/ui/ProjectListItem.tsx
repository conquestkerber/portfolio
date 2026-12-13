import { Link } from "react-router";

import { PROJECT_CATEGORY_LABEL, PROJECT_STATUS_LABEL, type ProjectSummary } from "@/entities/project";
import { Badge, Monogram } from "@/shared/components";
import { projectPath } from "@/shared/constants/routes";

export function ProjectListItem({ project }: { project: ProjectSummary }) {
    return (
        <article className="relative flex gap-4 rounded-card border border-border bg-surface p-4 transition-base focus-within:border-border-strong hover:border-border-strong">
            <Monogram accent={project.accent} className="size-9">
                <span className="text-xs">{project.monogram}</span>
            </Monogram>
            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-semibold text-fg">
                        <Link
                            to={projectPath(project.id)}
                            className="after:absolute after:inset-0 after:rounded-card after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-cyan"
                        >
                            {project.title}
                        </Link>
                    </h3>
                    <p className="text-xs text-fg-muted">
                        {project.context} <span aria-hidden="true">•</span> {PROJECT_CATEGORY_LABEL[project.category]}
                    </p>
                </div>
                <p className="mt-1 text-sm text-fg-secondary">{project.summary}</p>
                <ul aria-label="Technologies" className="mt-2 flex flex-wrap gap-1.5">
                    {project.status === "in-development" && (
                        <li>
                            <Badge tone="warning" dot>
                                {PROJECT_STATUS_LABEL[project.status]}
                            </Badge>
                        </li>
                    )}
                    {project.technologies.map((tech) => (
                        <li key={tech}>
                            <Badge>{tech}</Badge>
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}
