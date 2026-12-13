import { Link } from "react-router";

import { skills } from "@/content/skills/skills";
import { findSkillByName } from "@/entities/skill";
import { Badge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

import { skillHref } from "./skill-links";

export interface TechListProps {
    technologies: readonly string[];
    label?: string;
    className?: string;
}

export function TechList({ technologies, label = "Technologies", className }: TechListProps) {
    if (!technologies.length) return null;
    return (
        <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
            {technologies.map((tech) => {
                const skill = findSkillByName(skills, tech);
                return (
                    <li key={tech}>
                        {skill ? (
                            <Link
                                to={skillHref(skill.id)}
                                title={`${skill.name} — skill details`}
                                className="inline-flex min-h-6 items-center rounded-full bg-surface-interactive px-2.5 py-0.5 text-2xs font-medium whitespace-nowrap text-fg-secondary transition-base hover:bg-primary/20 hover:text-fg"
                            >
                                {tech}
                            </Link>
                        ) : (
                            <Badge>{tech}</Badge>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}
