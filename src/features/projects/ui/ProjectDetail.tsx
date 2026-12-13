import { ArrowLeft, Info } from "lucide-react";
import { type ReactNode } from "react";
import { Link, useParams } from "react-router";

import { experience } from "@/content/experience/experience";
import { projects } from "@/content/projects/projects";
import { findExperience } from "@/entities/experience";
import {
    FEATURE_STATUS_LABEL,
    findProject,
    PROJECT_CATEGORY_LABEL,
    PROJECT_STATUS_LABEL,
    type FeatureStatus,
    type Project,
    type TitledText,
} from "@/entities/project";
import { TechList } from "@/features/skills";
import {
    Accordion,
    AccordionItem,
    Badge,
    Card,
    ExternalLinks,
    ImageGallery,
    type BadgeTone,
    PageHeader,
} from "@/shared/components";
import { validLinks } from "@/shared/utils/links";
import { experiencePath, ROUTES } from "@/shared/constants/routes";

import { ProjectCard } from "./ProjectCard";

const FEATURE_TONE: Record<FeatureStatus, BadgeTone> = {
    implemented: "success",
    "in-progress": "warning",
    planned: "neutral",
};

const has = (items: readonly unknown[] | undefined): boolean => Boolean(items?.length);

interface SectionDef {
    id: string;
    title: string;
    render: () => ReactNode;
}

function TitledList({ items }: { items: TitledText[] }) {
    return (
        <div className="grid gap-3 @2xl:grid-cols-2">
            {items.map((item) => (
                <Card key={item.title} padding="sm">
                    <h3 className="text-sm font-semibold text-fg">{item.title}</h3>
                    <p className="mt-1 text-sm text-fg-secondary">{item.description}</p>
                </Card>
            ))}
        </div>
    );
}

function Bullets({ items }: { items: string[] }) {
    return (
        <ul className="flex list-disc flex-col gap-1.5 pl-5 text-fg-secondary marker:text-fg-muted">
            {items.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );
}

const buildSections = (project: Project): SectionDef[] => {
    const sections: (SectionDef | false | undefined)[] = [
        {
            id: "overview",
            title: "Overview",
            render: () => <p className="leading-relaxed text-fg-secondary">{project.overview}</p>,
        },
        project.problem !== undefined && {
            id: "problem",
            title: "Problem",
            render: () => <p className="leading-relaxed text-fg-secondary">{project.problem}</p>,
        },
        has(project.objectives) && {
            id: "objectives",
            title: "Objectives",
            render: () => <Bullets items={project.objectives ?? []} />,
        },
        (project.role !== undefined || has(project.responsibilities)) && {
            id: "role",
            title: "Role & responsibilities",
            render: () => (
                <div className="flex flex-col gap-3">
                    {project.role && <p className="text-fg">{project.role}</p>}
                    {project.responsibilities?.length ? <Bullets items={project.responsibilities} /> : null}
                </div>
            ),
        },
        project.technologies.length > 0 && {
            id: "stack",
            title: "Technology stack",
            render: () => <TechList technologies={project.technologies} />,
        },
        project.architecture && {
            id: "architecture",
            title: "Architecture",
            render: () => (
                <div className="flex flex-col gap-3">
                    <p className="leading-relaxed text-fg-secondary">{project.architecture?.summary}</p>
                    {project.architecture?.points && <Bullets items={project.architecture.points} />}
                </div>
            ),
        },
        has(project.caseStudies) && {
            id: "case-studies",
            title: "Technical case studies",
            render: () => (
                <Accordion defaultValue={[project.caseStudies?.[0]?.id ?? ""]}>
                    {(project.caseStudies ?? []).map((study) => (
                        <AccordionItem key={study.id} value={study.id} title={study.title}>
                            <p className="text-fg">{study.summary}</p>
                            <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 marker:text-fg-muted">
                                {study.points.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        </AccordionItem>
                    ))}
                </Accordion>
            ),
        },
        has(project.features) && {
            id: "features",
            title: "Features",
            render: () => (
                <ul className="grid gap-2 @xl:grid-cols-2">
                    {(project.features ?? []).map((feature) => (
                        <li
                            key={feature.title}
                            className="flex items-center justify-between gap-3 rounded-control border border-border bg-surface px-3 py-2 text-sm"
                        >
                            <span className="text-fg">{feature.title}</span>
                            <Badge tone={FEATURE_TONE[feature.status]} dot>
                                {FEATURE_STATUS_LABEL[feature.status]}
                            </Badge>
                        </li>
                    ))}
                </ul>
            ),
        },
        has(project.research) && {
            id: "research",
            title: "Technical research",
            render: () => <TitledList items={project.research ?? []} />,
        },
        has(project.challenges) && {
            id: "challenges",
            title: "Technical challenges",
            render: () => <TitledList items={project.challenges ?? []} />,
        },
        has(project.decisions) && {
            id: "decisions",
            title: "Engineering decisions",
            render: () => <TitledList items={project.decisions ?? []} />,
        },
        has(project.testing) && {
            id: "testing",
            title: "Testing strategy",
            render: () => <Bullets items={project.testing ?? []} />,
        },
        has(project.media) && {
            id: "screenshots",
            title: "Screenshots",
            render: () => <ImageGallery images={project.media ?? []} label={`${project.title} screenshots`} />,
        },
        has(project.outcomes) && {
            id: "outcomes",
            title: "Outcomes",
            render: () => <Bullets items={project.outcomes ?? []} />,
        },
        has(project.roadmap) && {
            id: "roadmap",
            title: "Roadmap",
            render: () => (
                <ol className="flex flex-col gap-3">
                    {(project.roadmap ?? []).map((milestone, index) => (
                        <li key={milestone.title} className="flex gap-3">
                            <span className="mt-0.5 font-mono text-xs text-fg-muted">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <div>
                                <p className="flex flex-wrap items-center gap-2 font-medium text-fg">
                                    {milestone.title}
                                    <Badge tone={FEATURE_TONE[milestone.status]} dot>
                                        {FEATURE_STATUS_LABEL[milestone.status]}
                                    </Badge>
                                </p>
                                <p className="text-sm text-fg-secondary">{milestone.items.join(" · ")}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            ),
        },
        has(project.futureImprovements) && {
            id: "future",
            title: "Future improvements",
            render: () => <Bullets items={project.futureImprovements ?? []} />,
        },
        validLinks(project.links).length > 0 && {
            id: "links",
            title: "Links",
            render: () => <ExternalLinks links={project.links} />,
        },
    ];
    return sections.filter((s): s is SectionDef => Boolean(s));
};

export function ProjectDetail() {
    const { projectId = "" } = useParams();
    const project = findProject(projects, projectId);
    if (!project) return null;

    const sections = buildSections(project);
    const job = project.experienceId ? findExperience(experience, project.experienceId) : undefined;
    const related = projects.filter(
        (p) => p.id !== project.id && p.experienceId && p.experienceId === project.experienceId
    );

    return (
        <article className="flex max-w-4xl flex-col gap-8 pb-8">
            <div className="flex flex-col gap-4">
                <PageHeader
                    file={`projects/${project.category}/${project.id}.md`}
                    title={project.title}
                    description={project.summary}
                />
                <div className="flex flex-wrap items-center gap-2">
                    <Badge
                        tone={
                            project.category === "professional"
                                ? "primary"
                                : project.category === "personal"
                                  ? "purple"
                                  : "neutral"
                        }
                    >
                        {PROJECT_CATEGORY_LABEL[project.category]}
                    </Badge>
                    <Badge tone={project.status === "in-development" ? "warning" : "success"} dot>
                        {PROJECT_STATUS_LABEL[project.status]}
                    </Badge>
                    {job ? (
                        <Link to={experiencePath(job.id)} className="text-sm text-primary-text hover:underline">
                            {job.company} — {job.role}
                        </Link>
                    ) : (
                        <span className="text-sm text-fg-muted">{project.context}</span>
                    )}
                </div>
            </div>

            {project.notes?.map((note) => (
                <p
                    key={note}
                    className="flex gap-2 rounded-card border border-border bg-sidebar p-3 text-sm text-fg-secondary"
                >
                    <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary-text" />
                    {note}
                </p>
            ))}

            {sections.length > 2 && (
                <nav aria-label="On this page" className="flex flex-wrap gap-2">
                    {sections.map((section) => (
                        <a
                            key={section.id}
                            href={`#${section.id}`}
                            className="rounded-full border border-border px-3 py-1 text-xs text-fg-secondary transition-base hover:border-border-strong hover:text-fg"
                        >
                            {section.title}
                        </a>
                    ))}
                </nav>
            )}

            {sections.map((section) => (
                <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-title`}
                    className="scroll-mt-4"
                >
                    <h2 id={`${section.id}-title`} className="mb-3 text-xl font-semibold text-fg">
                        {section.title}
                    </h2>
                    {section.render()}
                </section>
            ))}

            {related.length > 0 && (
                <section aria-labelledby="related-title">
                    <h2 id="related-title" className="mb-3 text-xl font-semibold text-fg">
                        Related projects
                    </h2>
                    <ul className="grid [grid-template-columns:repeat(auto-fill,minmax(15rem,1fr))] gap-4">
                        {related.map((p) => (
                            <li key={p.id} className="flex">
                                <ProjectCard project={p} className="w-full" />
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <div className="flex flex-wrap gap-4 border-t border-border pt-6 text-sm">
                <Link
                    to={ROUTES.projects}
                    className="inline-flex items-center gap-1 font-medium text-primary-text hover:underline"
                >
                    <ArrowLeft aria-hidden="true" className="size-4" /> All projects
                </Link>
                {project.category === "academic" && (
                    <Link to={ROUTES.education} className="font-medium text-primary-text hover:underline">
                        Education
                    </Link>
                )}
            </div>
        </article>
    );
}
