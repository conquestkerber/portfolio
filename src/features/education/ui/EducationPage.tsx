import { ArrowRight, GraduationCap } from "lucide-react";
import { Link } from "react-router";

import { education, languages } from "@/content/education/education";
import { projects } from "@/content/projects/projects";
import { projectsByIds } from "@/entities/project";
import { Card, PageHeader } from "@/shared/components";
import { projectPath, ROUTES } from "@/shared/constants/routes";

export function EducationPage() {
    return (
        <div className="flex max-w-4xl flex-col gap-8 pb-8">
            <PageHeader file="education.json" title="Education" />
            <ul className="flex flex-col gap-4">
                {education.map((item) => {
                    const related = projectsByIds(projects, item.projectIds);
                    return (
                        <li key={item.id}>
                            <Card as="article" className="flex gap-4">
                                <GraduationCap
                                    aria-hidden="true"
                                    className="mt-0.5 size-6 shrink-0 text-primary-text"
                                />
                                <div className="min-w-0 flex-1">
                                    <h2 className="text-lg font-semibold text-fg">
                                        {item.institution}, {item.qualification}
                                    </h2>
                                    <p className="text-sm text-fg-muted">{item.location}</p>
                                    {item.focus && <p className="mt-2 text-sm text-fg-secondary">{item.focus}</p>}
                                    {related.length > 0 && (
                                        <div className="mt-4">
                                            <h3 className="text-xs font-semibold tracking-wider text-fg-muted uppercase">
                                                Faculty projects
                                            </h3>
                                            <ul className="mt-2 flex flex-col gap-1.5">
                                                {related.map((p) => (
                                                    <li key={p.id} className="text-sm">
                                                        <Link
                                                            to={projectPath(p.id)}
                                                            className="font-medium text-primary-text hover:underline"
                                                        >
                                                            {p.title}
                                                        </Link>
                                                        <span className="text-fg-secondary"> — {p.summary}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </Card>
                        </li>
                    );
                })}
            </ul>
            <Card
                as="section"
                aria-labelledby="languages-summary"
                padding="sm"
                className="flex flex-wrap items-center justify-between gap-3"
            >
                <div>
                    <h2 id="languages-summary" className="text-sm font-semibold text-fg">
                        Languages
                    </h2>
                    <p className="text-sm text-fg-secondary">
                        {languages.map((l) => `${l.name} — ${l.level}`).join(" · ")}
                    </p>
                </div>
                <Link
                    to={ROUTES.languages}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary-text hover:underline"
                >
                    languages.json <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
            </Card>
        </div>
    );
}
