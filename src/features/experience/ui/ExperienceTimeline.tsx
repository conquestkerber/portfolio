import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { experience } from "@/content/experience/experience";
import { concurrentWith, experienceDuration, isCurrent, sortExperience } from "@/entities/experience";
import { Badge, PageHeader } from "@/shared/components";
import { experiencePath } from "@/shared/constants/routes";
import { formatPeriod } from "@/shared/utils/period";

export function ExperienceTimeline() {
    const items = sortExperience(experience);

    return (
        <div className="flex max-w-4xl flex-col gap-8 pb-8">
            <PageHeader
                file="experience/"
                title="Professional Experience"
                description="Mobile and web development across digital media, financial services and data-driven platforms."
            />
            <ol className="relative flex flex-col gap-6 border-l border-border pl-6">
                {items.map((item) => {
                    const concurrent = concurrentWith(experience, item);
                    return (
                        <li key={item.id} className="relative">
                            <span
                                aria-hidden="true"
                                className={`absolute top-6 -left-[1.95rem] size-3.5 rounded-full border-2 border-app ${isCurrent(item) ? "bg-success" : "bg-border-strong"}`}
                            />
                            <article className="relative rounded-card border border-border bg-surface p-5 shadow-card transition-base focus-within:border-border-strong hover:border-border-strong">
                                <p className="font-mono text-xs text-fg-muted">
                                    <time dateTime={item.period.start}>
                                        {formatPeriod(item.period).split(" – ")[0]}
                                    </time>
                                    {" – "}
                                    {item.period.end ? (
                                        <time dateTime={item.period.end}>
                                            {formatPeriod(item.period).split(" – ")[1]}
                                        </time>
                                    ) : (
                                        "Present"
                                    )}
                                    <span aria-hidden="true"> · </span>
                                    {experienceDuration(item)}
                                </p>
                                <h2 className="mt-1.5 text-lg font-semibold text-fg">
                                    <Link
                                        to={experiencePath(item.id)}
                                        className="after:absolute after:inset-0 after:rounded-card after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-cyan"
                                    >
                                        {item.role} <span className="text-fg-secondary">at</span> {item.company}
                                    </Link>
                                </h2>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {isCurrent(item) && (
                                        <Badge tone="success" dot>
                                            Current
                                        </Badge>
                                    )}
                                    {item.industry && <Badge tone="primary">{item.industry}</Badge>}
                                    {concurrent.length > 0 && (
                                        <Badge>Concurrent with {concurrent.map((c) => c.company).join(", ")}</Badge>
                                    )}
                                </div>
                                <p className="mt-3 text-sm text-fg-secondary">{item.summary}</p>
                                {item.technologies.length > 0 && (
                                    <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-1.5">
                                        {item.technologies.map((tech) => (
                                            <li key={tech}>
                                                <Badge>{tech}</Badge>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                <p
                                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-text"
                                    aria-hidden="true"
                                >
                                    Open experience/{item.id}.md <ArrowRight className="size-4" />
                                </p>
                            </article>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
