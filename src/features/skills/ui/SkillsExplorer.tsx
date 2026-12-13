import { useMemo } from "react";
import { useSearchParams } from "react-router";

import { skillCategories, skills } from "@/content/skills/skills";
import {
    EXPERIENCE_LABEL,
    EXPERIENCE_LEVELS,
    EXPERIENCE_SHORT_LABEL,
    filterSkills,
    isExperienceLevel,
    type ExperienceLevel,
    type SkillCategoryId,
} from "@/entities/skill";
import { Badge, Button, EmptyState, SearchInput, PageHeader } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

import { SelectedSkillPanel } from "./SelectedSkillPanel";
import { EXPERIENCE_TONE } from "./experience-tone";
import { SkillGrid } from "./SkillGrid";
import { useSelectedSkill } from "./use-selected-skill";

const isCategory = (value: string | null): value is SkillCategoryId => skillCategories.some((c) => c.id === value);

const chip = (active: boolean) =>
    cn(
        "inline-flex h-8 items-center gap-2 rounded-full border px-3 text-sm transition-base",
        active
            ? "border-primary bg-primary/15 text-fg"
            : "border-border text-fg-secondary hover:border-border-strong hover:text-fg"
    );

export function SkillsExplorer() {
    const [params, setParams] = useSearchParams();
    const [selected, select] = useSelectedSkill();

    const categoryParam = params.get("category");
    const category = isCategory(categoryParam) ? categoryParam : null;
    const levelParam = params.get("level");
    const level: ExperienceLevel | null = isExperienceLevel(levelParam) ? levelParam : null;
    const query = params.get("q") ?? "";

    const update = (key: string, value: string | null) => {
        setParams(
            (prev) => {
                const next = new URLSearchParams(prev);
                if (value) next.set(key, value);
                else next.delete(key);
                return next;
            },
            { replace: true }
        );
    };

    const results = useMemo(
        () => filterSkills(skills, { category, experience: level, query }),
        [category, level, query]
    );

    return (
        <div className="flex flex-col gap-6 pb-8">
            <PageHeader
                file="skills/"
                title="Skills"
                description="Technologies classified by evidence — where each one was actually used. Select a skill to see projects and experience behind it."
            />

            <dl className="grid gap-2 text-xs @2xl:grid-cols-2">
                {EXPERIENCE_LEVELS.map((l) => (
                    <div key={l} className="flex items-center gap-2">
                        <dt>
                            <Badge tone={EXPERIENCE_TONE[l]}>{EXPERIENCE_SHORT_LABEL[l]}</Badge>
                        </dt>
                        <dd className="text-fg-secondary">{EXPERIENCE_LABEL[l]}</dd>
                    </div>
                ))}
            </dl>

            <div className="flex flex-col gap-3 rounded-card border border-border bg-sidebar p-4">
                <div role="group" aria-label="Category" className="flex flex-wrap gap-1.5">
                    <button
                        type="button"
                        aria-pressed={category === null}
                        onClick={() => {
                            update("category", null);
                        }}
                        className={chip(category === null)}
                    >
                        All categories
                    </button>
                    {skillCategories.map((c) => (
                        <button
                            key={c.id}
                            type="button"
                            aria-pressed={category === c.id}
                            onClick={() => {
                                update("category", c.id);
                            }}
                            className={chip(category === c.id)}
                        >
                            {c.title}
                        </button>
                    ))}
                </div>
                <div role="group" aria-label="Experience type" className="flex flex-wrap gap-1.5">
                    <button
                        type="button"
                        aria-pressed={level === null}
                        onClick={() => {
                            update("level", null);
                        }}
                        className={chip(level === null)}
                    >
                        Any experience
                    </button>
                    {EXPERIENCE_LEVELS.map((l) => (
                        <button
                            key={l}
                            type="button"
                            aria-pressed={level === l}
                            onClick={() => {
                                update("level", l);
                            }}
                            className={chip(level === l)}
                        >
                            {EXPERIENCE_SHORT_LABEL[l]}
                        </button>
                    ))}
                </div>
                <SearchInput
                    label="Search skills"
                    placeholder="Search skills, e.g. “RTK” or “testing”…"
                    value={query}
                    onValueChange={(value) => {
                        update("q", value || null);
                    }}
                />
            </div>

            <p role="status" className="text-sm text-fg-secondary">
                {results.length} {results.length === 1 ? "skill" : "skills"}
            </p>

            {selected && (
                <SelectedSkillPanel
                    skill={selected}
                    onClose={() => {
                        select(null);
                    }}
                />
            )}

            {results.length ? (
                <SkillGrid skills={results} selectedId={selected?.id ?? null} onSelect={select} />
            ) : (
                <EmptyState
                    title="No skills match"
                    description="Try another category, experience type or search term."
                    action={
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => {
                                setParams(selected ? { skill: selected.id } : {}, { replace: true });
                            }}
                        >
                            Clear filters
                        </Button>
                    }
                />
            )}
        </div>
    );
}
