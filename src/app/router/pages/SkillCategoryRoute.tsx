import { useParams } from "react-router";

import { skillCategories } from "@/content/skills/skills";
import { SkillCategoryPage } from "@/features/skills";

import { NotFoundPage } from "./NotFoundPage";

export function SkillCategoryRoute() {
    const { category = "" } = useParams();
    return skillCategories.some((c) => c.id === category) ? <SkillCategoryPage /> : <NotFoundPage />;
}
