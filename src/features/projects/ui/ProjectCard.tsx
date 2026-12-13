import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import { PROJECT_CATEGORY_LABEL, PROJECT_STATUS_LABEL, type ProjectSummary } from "@/entities/project";
import { Badge, Card, GradientCover, Monogram } from "@/shared/components";
import { projectPath } from "@/shared/constants/routes";
import { cn } from "@/shared/utils/cn";

export interface ProjectCardProps {
    project: ProjectSummary;
    featured?: boolean;
    headingLevel?: 2 | 3 | 4;
    compact?: boolean;
    className?: string;
}

export function ProjectCard({
    project,
    featured = false,
    headingLevel = 3,
    compact = false,
    className,
}: ProjectCardProps) {
    const Heading = `h${String(headingLevel)}` as "h2" | "h3" | "h4";
    const title = (featured ? project.featuredTitle : undefined) ?? project.title;
    const meta =
        project.status === "in-development"
            ? PROJECT_STATUS_LABEL[project.status]
            : PROJECT_CATEGORY_LABEL[project.category];

    return (
        <Card as="article" interactive padding="none" className={cn("flex flex-col overflow-hidden", className)}>
            {!compact && <GradientCover accent={project.accent} className="absolute inset-x-0 top-0 h-28 w-full" />}
            <div className={cn("relative flex flex-1 flex-col gap-3", compact ? "p-4" : "p-5")}>
                <div className="flex items-start justify-between">
                    <Monogram accent={project.accent} className={cn(compact && "size-8")}>
                        <span className="text-sm">{project.monogram}</span>
                    </Monogram>
                    <ArrowUpRight aria-hidden="true" className="size-4 text-fg-muted" />
                </div>
                <div>
                    <Heading className="font-semibold text-fg">
                        <Link
                            to={projectPath(project.id)}
                            className="after:absolute after:inset-0 after:rounded-card after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-cyan"
                        >
                            {title}
                        </Link>
                    </Heading>
                    <p className="mt-0.5 text-xs text-fg-muted">
                        {project.context} <span aria-hidden="true">•</span> {meta}
                    </p>
                </div>
                <p className="text-sm text-fg-secondary">{project.summary}</p>
                {project.technologies.length > 0 && (
                    <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((tech) => (
                            <li key={tech}>
                                <Badge>{tech}</Badge>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </Card>
    );
}
