import { ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router";

import { skillCategories, skills } from "@/content/skills/skills";
import { ROUTES } from "@/shared/constants/routes";
import { PageHeader } from "@/shared/components";

import { SelectedSkillPanel } from "./SelectedSkillPanel";
import { SkillGrid } from "./SkillGrid";
import { useSelectedSkill } from "./use-selected-skill";

export function SkillCategoryPage() {
    const { category: id = "" } = useParams();
    const [selected, select] = useSelectedSkill();
    const category = skillCategories.find((c) => c.id === id);
    if (!category) return null;
    const items = skills.filter((s) => s.category === category.id);

    return (
        <div className="flex flex-col gap-6 pb-8">
            <PageHeader file={`skills/${category.id}.ts`} title={category.title} />
            {selected && (
                <SelectedSkillPanel
                    skill={selected}
                    onClose={() => {
                        select(null);
                    }}
                />
            )}
            <SkillGrid skills={items} selectedId={selected?.id ?? null} onSelect={select} />
            <Link
                to={ROUTES.skills}
                className="inline-flex w-fit items-center gap-1 text-sm font-medium text-primary-text hover:underline"
            >
                All skills and filters <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
        </div>
    );
}
