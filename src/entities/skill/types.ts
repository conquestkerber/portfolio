export type SkillCategoryId =
    | "frontend"
    | "mobile"
    | "state-data"
    | "testing"
    | "ci-cd"
    | "services"
    | "backend"
    | "fundamentals";

export type ExperienceLevel = "professional" | "personal" | "academic" | "learning";

export interface SkillCategory {
    id: SkillCategoryId;
    title: string;
}

export interface Skill {
    id: string;
    name: string;
    category: SkillCategoryId;
    experience: ExperienceLevel;
    aliases?: string[];
    applied?: string[];
    projectIds: string[];
    experienceIds: string[];
}
