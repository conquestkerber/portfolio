import { skillCategories } from "@/content/skills/skills";
import { EXPERIENCE_SHORT_LABEL, type Skill } from "@/entities/skill";
import { Badge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

import { EXPERIENCE_TONE } from "./experience-tone";

export interface SkillGridProps {
    skills: Skill[];
    selectedId: string | null;
    onSelect: (id: string | null) => void;
}

export function SkillGrid({ skills, selectedId, onSelect }: SkillGridProps) {
    return (
        <div className="flex flex-col gap-8">
            {skillCategories.map((category) => {
                const items = skills.filter((s) => s.category === category.id);
                if (!items.length) return null;
                return (
                    <section
                        key={category.id}
                        aria-labelledby={`skills-${category.id}`}
                        className="flex flex-col gap-3"
                    >
                        <h2 id={`skills-${category.id}`} className="text-lg font-semibold text-fg">
                            {category.title}{" "}
                            <span className="font-mono text-xs font-normal text-fg-muted">{items.length}</span>
                        </h2>
                        <ul className="grid [grid-template-columns:repeat(auto-fill,minmax(13rem,1fr))] gap-2">
                            {items.map((skill) => {
                                const selected = skill.id === selectedId;
                                const evidence = skill.projectIds.length + skill.experienceIds.length;
                                return (
                                    <li key={skill.id}>
                                        <button
                                            type="button"
                                            aria-pressed={selected}
                                            onClick={() => {
                                                onSelect(selected ? null : skill.id);
                                            }}
                                            className={cn(
                                                "flex h-full w-full flex-col items-start gap-2 rounded-card border p-3 text-left transition-base",
                                                selected
                                                    ? "border-primary bg-primary/15"
                                                    : "border-border bg-surface hover:border-border-strong hover:bg-surface-interactive"
                                            )}
                                        >
                                            <span className="text-sm font-medium text-fg">{skill.name}</span>
                                            <span className="flex flex-wrap items-center gap-2">
                                                <Badge tone={EXPERIENCE_TONE[skill.experience]}>
                                                    {EXPERIENCE_SHORT_LABEL[skill.experience]}
                                                </Badge>
                                                {evidence > 0 && (
                                                    <span className="text-2xs text-fg-muted">
                                                        {skill.projectIds.length}{" "}
                                                        {skill.projectIds.length === 1 ? "project" : "projects"}
                                                    </span>
                                                )}
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </section>
                );
            })}
        </div>
    );
}
