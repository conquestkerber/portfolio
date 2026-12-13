import { Atom, Blocks, Braces, Code2, Layers, MapPin } from "lucide-react";
import { type ReactNode } from "react";
import { Link } from "react-router";

import { experience } from "@/content/experience/experience";
import { projects } from "@/content/projects/projects";
import { coreSkillIds, skills } from "@/content/skills/skills";
import { experienceDuration, findExperience, type Experience } from "@/entities/experience";
import {
    FEATURE_STATUS_LABEL,
    PROJECT_CATEGORY_LABEL,
    PROJECT_STATUS_LABEL,
    projectsByIds,
    type FeatureStatus,
    type Project,
} from "@/entities/project";
import { findSkill, type SkillCategory } from "@/entities/skill";
import { type WorkspaceNode } from "@/entities/workspace-file";
import { SkillDetails, skillHref, TechList } from "@/features/skills";
import { Accordion, AccordionItem, Badge } from "@/shared/components";
import { experiencePath, projectPath } from "@/shared/constants/routes";
import { formatPeriod } from "@/shared/utils/period";

const CORE_ICONS: Record<string, ReactNode> = {
    "react-native": <Atom className="text-cyan-text" />,
    react: <Blocks className="text-purple-text" />,
    typescript: <Braces className="text-primary-text" />,
    "redux-toolkit": <Layers className="text-purple-text" />,
    expo: <Code2 className="text-fg" />,
};

export function SectionLabel({ children }: { children: ReactNode }) {
    return <p className="text-2xs font-semibold tracking-wider text-fg-muted uppercase">{children}</p>;
}

function Field({ label, children }: { label: string; children: ReactNode }) {
    return (
        <>
            <dt className="text-fg-muted">{label}</dt>
            <dd className="min-w-0 text-fg">{children}</dd>
        </>
    );
}

export function CoreTechnologiesView() {
    const core = coreSkillIds.flatMap((id) => {
        const skill = findSkill(skills, id);
        return skill ? [skill] : [];
    });
    return (
        <div className="flex flex-col gap-3">
            <SectionLabel>Core technologies</SectionLabel>
            <Accordion type="single" defaultValue={[core[0]?.id ?? ""]} headingLevel={3}>
                {core.map((skill) => (
                    <AccordionItem key={skill.id} value={skill.id} title={skill.name} icon={CORE_ICONS[skill.id]}>
                        <SkillDetails skill={skill} hideTitle headingLevel={3} />
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    );
}

export function SkillView({ skillId }: { skillId: string }) {
    const skill = findSkill(skills, skillId);
    if (!skill) return null;
    return (
        <div className="flex flex-col gap-3">
            <SectionLabel>Technology</SectionLabel>
            <SkillDetails skill={skill} headingLevel={3} />
        </div>
    );
}

const STATUS_ORDER: FeatureStatus[] = ["implemented", "in-progress", "planned"];

export function ProjectView({ project }: { project: Project }) {
    const job = project.experienceId ? findExperience(experience, project.experienceId) : undefined;
    const featureCounts = STATUS_ORDER.map(
        (status) => [status, (project.features ?? []).filter((f) => f.status === status).length] as const
    ).filter(([, count]) => count > 0);

    return (
        <div className="flex flex-col gap-4 text-sm">
            <div>
                <SectionLabel>Project</SectionLabel>
                <h3 className="mt-1 text-base font-semibold text-fg">{project.title}</h3>
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
                <Field label="Type">{PROJECT_CATEGORY_LABEL[project.category]}</Field>
                <Field label="Status">
                    <Badge tone={project.status === "in-development" ? "warning" : "success"} dot>
                        {PROJECT_STATUS_LABEL[project.status]}
                    </Badge>
                </Field>
                {job && (
                    <Field label="Experience">
                        <Link to={experiencePath(job.id)} className="text-primary-text hover:underline">
                            {job.company}
                        </Link>
                    </Field>
                )}
            </dl>
            {project.technologies.length > 0 && (
                <div className="flex flex-col gap-2">
                    <SectionLabel>Technology stack</SectionLabel>
                    <TechList technologies={project.technologies} />
                </div>
            )}
            {project.architecture && (
                <div className="flex flex-col gap-1">
                    <SectionLabel>Architecture</SectionLabel>
                    <p className="text-fg-secondary">{project.architecture.summary}</p>
                </div>
            )}
            {featureCounts.length > 0 && (
                <div className="flex flex-col gap-2">
                    <SectionLabel>Features</SectionLabel>
                    <ul className="flex flex-wrap gap-2">
                        {featureCounts.map(([status, count]) => (
                            <li key={status}>
                                <Badge
                                    tone={
                                        status === "implemented"
                                            ? "success"
                                            : status === "in-progress"
                                              ? "warning"
                                              : "neutral"
                                    }
                                >
                                    {count} {FEATURE_STATUS_LABEL[status].toLowerCase()}
                                </Badge>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            {project.decisions?.length ? (
                <div className="flex flex-col gap-1">
                    <SectionLabel>Technical decisions</SectionLabel>
                    <ul className="flex list-disc flex-col gap-1 pl-4 text-fg-secondary marker:text-fg-muted">
                        {project.decisions.map((d) => (
                            <li key={d.title}>{d.title}</li>
                        ))}
                    </ul>
                </div>
            ) : null}
            {project.caseStudies?.length ? (
                <div className="flex flex-col gap-1">
                    <SectionLabel>Case studies</SectionLabel>
                    <ul className="flex list-disc flex-col gap-1 pl-4 text-fg-secondary marker:text-fg-muted">
                        {project.caseStudies.map((c) => (
                            <li key={c.id}>{c.title}</li>
                        ))}
                    </ul>
                </div>
            ) : null}
        </div>
    );
}

export function ExperienceView({ item }: { item: Experience }) {
    const related = projectsByIds(projects, item.projectIds);
    return (
        <div className="flex flex-col gap-4 text-sm">
            <div>
                <SectionLabel>Experience</SectionLabel>
                <h3 className="mt-1 text-base font-semibold text-fg">{item.company}</h3>
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
                <Field label="Role">{item.role}</Field>
                <Field label="Period">
                    {formatPeriod(item.period)}
                    <span className="block text-xs text-fg-muted">{experienceDuration(item)}</span>
                </Field>
                {item.industry && <Field label="Industry">{item.industry}</Field>}
            </dl>
            {related.length > 0 && (
                <div className="flex flex-col gap-1">
                    <SectionLabel>Related projects</SectionLabel>
                    {related.map((p) => (
                        <Link key={p.id} to={projectPath(p.id)} className="text-primary-text hover:underline">
                            {p.title}
                        </Link>
                    ))}
                </div>
            )}
            {item.technologies.length > 0 && (
                <div className="flex flex-col gap-2">
                    <SectionLabel>Technologies</SectionLabel>
                    <TechList technologies={item.technologies} />
                </div>
            )}
            {item.highlights && (
                <div className="flex flex-col gap-1">
                    <SectionLabel>Highlights</SectionLabel>
                    <ul className="flex list-disc flex-col gap-1 pl-4 text-fg-secondary marker:text-fg-muted">
                        {item.highlights.map((h) => (
                            <li key={h.title}>{h.title}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}

export function SkillFileView({ category }: { category: SkillCategory }) {
    return (
        <div className="flex flex-col gap-4 text-sm">
            <div className="flex flex-col gap-2">
                <SectionLabel>{category.title}</SectionLabel>
                <ul className="flex flex-col gap-1">
                    {skills
                        .filter((s) => s.category === category.id)
                        .map((s) => (
                            <li key={s.id}>
                                <Link to={skillHref(s.id)} className="text-primary-text hover:underline">
                                    {s.name}
                                </Link>
                            </li>
                        ))}
                </ul>
            </div>
            <p className="text-xs text-fg-muted">Select a skill to see where it was used.</p>
        </div>
    );
}

export function FileView({ node }: { node: WorkspaceNode }) {
    return (
        <div className="flex flex-col gap-4 text-sm">
            <div>
                <SectionLabel>Selected</SectionLabel>
                <h3 className="mt-1 text-base font-semibold text-fg">{node.title}</h3>
                <p className="mt-0.5 font-mono text-xs text-fg-muted">{node.id}</p>
            </div>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
                <Field label="Type">{node.kind === "folder" ? "Folder overview" : "Document"}</Field>
                <Field label="Section">
                    <span className="capitalize">{node.section}</span>
                </Field>
            </dl>
            <p className="flex items-center gap-2 text-xs text-fg-muted">
                <MapPin aria-hidden="true" className="size-3.5" />
                Open a project, experience entry or skill for detailed context.
            </p>
        </div>
    );
}
