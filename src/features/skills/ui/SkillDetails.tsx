import { Check } from "lucide-react";
import { Link } from "react-router";

import { experience } from "@/content/experience/experience";
import { projects } from "@/content/projects/projects";
import { skillCategories } from "@/content/skills/skills";
import { projectsByIds } from "@/entities/project";
import { EXPERIENCE_LABEL, type Skill } from "@/entities/skill";
import { Badge } from "@/shared/components";
import { experiencePath, projectPath } from "@/shared/constants/routes";

import { EXPERIENCE_TONE } from "./experience-tone";

export interface SkillDetailsProps {
    skill: Skill;
    hideTitle?: boolean;
    headingLevel?: 2 | 3;
}

export function SkillDetails({ skill, hideTitle = false, headingLevel = 3 }: SkillDetailsProps) {
    const Heading = `h${String(headingLevel)}` as "h2" | "h3";
    const Sub = `h${String(headingLevel + 1)}` as "h3" | "h4";
    const category = skillCategories.find((c) => c.id === skill.category);
    const usedIn = projectsByIds(projects, skill.projectIds);
    const jobs = experience.filter((e) => skill.experienceIds.includes(e.id));

    return (
        <div className="flex flex-col gap-4 text-sm">
            {!hideTitle && (
                <div>
                    <Heading className="text-base font-semibold text-fg">{skill.name}</Heading>
                    {category && <p className="text-xs text-fg-muted">{category.title}</p>}
                </div>
            )}
            <dl className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-3">
                <dt className="text-fg-muted">Experience</dt>
                <dd>
                    <Badge tone={EXPERIENCE_TONE[skill.experience]}>{EXPERIENCE_LABEL[skill.experience]}</Badge>
                </dd>
                {jobs.length > 0 && (
                    <>
                        <dt className="text-fg-muted">Professional use</dt>
                        <dd className="flex flex-col gap-1">
                            {jobs.map((job) => (
                                <Link
                                    key={job.id}
                                    to={experiencePath(job.id)}
                                    className="text-primary-text hover:underline"
                                >
                                    {job.company} — {job.role}
                                </Link>
                            ))}
                        </dd>
                    </>
                )}
                {usedIn.length > 0 && (
                    <>
                        <dt className="text-fg-muted">Used in</dt>
                        <dd className="flex flex-col gap-1">
                            {usedIn.map((project) => (
                                <Link
                                    key={project.id}
                                    to={projectPath(project.id)}
                                    className="text-primary-text hover:underline"
                                >
                                    {project.title}
                                </Link>
                            ))}
                        </dd>
                    </>
                )}
            </dl>
            {skill.applied?.length ? (
                <div>
                    <Sub className="mb-2 text-xs font-semibold tracking-wider text-fg-muted uppercase">
                        Applied knowledge
                    </Sub>
                    <ul className="flex flex-col gap-1.5">
                        {skill.applied.map((item) => (
                            <li key={item} className="flex gap-2 text-fg-secondary">
                                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            ) : null}
            {!usedIn.length && !jobs.length && (
                <p className="text-fg-secondary">No project evidence yet — currently exploring this technology.</p>
            )}
        </div>
    );
}
