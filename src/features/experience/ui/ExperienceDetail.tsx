import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router";

import { experience } from "@/content/experience/experience";
import { projects } from "@/content/projects/projects";
import { concurrentWith, experienceDuration, findExperience, isCurrent } from "@/entities/experience";
import { projectsByIds } from "@/entities/project";
import { ProjectCard } from "@/features/projects";
import { TechList } from "@/features/skills";
import { Badge, Card, ExternalLinks, PageHeader } from "@/shared/components";
import { experiencePath, ROUTES } from "@/shared/constants/routes";
import { formatPeriod } from "@/shared/utils/period";

export function ExperienceDetail() {
    const { experienceId = "" } = useParams();
    const item = findExperience(experience, experienceId);
    if (!item) return null;

    const related = projectsByIds(projects, item.projectIds);
    const concurrent = concurrentWith(experience, item);

    return (
        <article className="flex max-w-4xl flex-col gap-8 pb-8">
            <PageHeader file={`experience/${item.id}.md`} title={`${item.company} — ${item.role}`} />

            <dl className="grid gap-x-8 gap-y-1 text-sm @md:grid-cols-[auto_1fr] @md:gap-y-3">
                <dt className="text-fg-muted">Role</dt>
                <dd className="text-fg">
                    {item.role}
                    {item.employment && <span className="text-fg-muted"> · {item.employment}</span>}
                </dd>
                <dt className="text-fg-muted">Period</dt>
                <dd className="flex flex-wrap items-center gap-2 text-fg">
                    {formatPeriod(item.period)} <span className="text-fg-muted">· {experienceDuration(item)}</span>
                    {isCurrent(item) && (
                        <Badge tone="success" dot>
                            Current
                        </Badge>
                    )}
                </dd>
                {item.industry && (
                    <>
                        <dt className="text-fg-muted">Industry</dt>
                        <dd className="text-fg">
                            {item.industry}
                            {item.location && <span className="text-fg-muted"> · {item.location}</span>}
                        </dd>
                    </>
                )}
                {concurrent.length > 0 && (
                    <>
                        <dt className="text-fg-muted">Concurrent with</dt>
                        <dd className="flex flex-wrap gap-x-3">
                            {concurrent.map((c) => (
                                <Link
                                    key={c.id}
                                    to={experiencePath(c.id)}
                                    className="text-primary-text hover:underline"
                                >
                                    {c.company} ({formatPeriod(c.period)})
                                </Link>
                            ))}
                        </dd>
                    </>
                )}
            </dl>

            <section aria-labelledby="overview-title">
                <h2 id="overview-title" className="text-xl font-semibold">
                    Overview
                </h2>
                <p className="mt-3 leading-relaxed text-fg-secondary">{item.summary}</p>
            </section>

            {item.highlights && (
                <section aria-labelledby="highlights-title">
                    <h2 id="highlights-title" className="text-xl font-semibold">
                        Highlights
                    </h2>
                    <div className="mt-4 grid gap-4 @2xl:grid-cols-2">
                        {item.highlights.map((h) => (
                            <Card key={h.title} as="section" padding="sm" aria-label={h.title}>
                                <h3 className="text-sm font-semibold text-fg">{h.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-fg-secondary">{h.description}</p>
                            </Card>
                        ))}
                    </div>
                </section>
            )}

            {item.responsibilities && (
                <section aria-labelledby="responsibilities-title">
                    <h2 id="responsibilities-title" className="text-xl font-semibold">
                        Responsibilities
                    </h2>
                    <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-fg-secondary marker:text-fg-muted">
                        {item.responsibilities.map((r) => (
                            <li key={r}>{r}</li>
                        ))}
                    </ul>
                </section>
            )}

            {item.technologies.length > 0 && (
                <section aria-labelledby="tech-title">
                    <h2 id="tech-title" className="text-xl font-semibold">
                        Technologies
                    </h2>
                    <TechList technologies={item.technologies} className="mt-3" />
                </section>
            )}

            {item.links && (
                <section aria-labelledby="links-title">
                    <h2 id="links-title" className="text-xl font-semibold">
                        Live apps
                    </h2>
                    <ExternalLinks links={item.links} className="mt-3" />
                </section>
            )}

            {related.length > 0 && (
                <section aria-labelledby="projects-title">
                    <h2 id="projects-title" className="text-xl font-semibold">
                        Related projects
                    </h2>
                    <ul className="mt-4 grid [grid-template-columns:repeat(auto-fill,minmax(15rem,1fr))] gap-4">
                        {related.map((project) => (
                            <li key={project.id} className="flex">
                                <ProjectCard project={project} className="w-full" />
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <Link
                to={ROUTES.experience}
                className="inline-flex w-fit items-center gap-1 text-sm font-medium text-primary-text hover:underline"
            >
                <ArrowLeft aria-hidden="true" className="size-4" /> All experience
            </Link>
        </article>
    );
}
