import { type ExperienceLevel, type Skill, type SkillCategoryId } from "./types";

export const EXPERIENCE_LEVELS: readonly ExperienceLevel[] = ["professional", "personal", "academic", "learning"];

export const EXPERIENCE_LABEL: Record<ExperienceLevel, string> = {
    professional: "Professional Experience",
    personal: "Personal Project Experience",
    academic: "Academic Experience",
    learning: "Familiar / Learning",
};

export const EXPERIENCE_SHORT_LABEL: Record<ExperienceLevel, string> = {
    professional: "Professional",
    personal: "Personal projects",
    academic: "Academic",
    learning: "Learning",
};

export const isExperienceLevel = (value: string | null): value is ExperienceLevel =>
    value !== null && (EXPERIENCE_LEVELS as readonly string[]).includes(value);

const normalize = (value: string) => value.trim().toLowerCase();

export const findSkillByName = (skills: readonly Skill[], name: string): Skill | undefined => {
    const key = normalize(name);
    return skills.find((s) => normalize(s.name) === key || (s.aliases ?? []).some((a) => normalize(a) === key));
};

export const findSkill = (skills: readonly Skill[], id: string): Skill | undefined => skills.find((s) => s.id === id);

export interface SkillFilter {
    category?: SkillCategoryId | null;
    experience?: ExperienceLevel | null;
    query?: string;
}

export const filterSkills = (skills: readonly Skill[], { category, experience, query = "" }: SkillFilter): Skill[] => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    return skills.filter(
        (s) =>
            (!category || s.category === category) &&
            (!experience || s.experience === experience) &&
            terms.every((t) => [s.name, ...(s.aliases ?? [])].join(" ").toLowerCase().includes(t))
    );
};

export const skillsForProject = (skills: readonly Skill[], projectId: string): Skill[] =>
    skills.filter((s) => s.projectIds.includes(projectId));

export const skillsForExperience = (skills: readonly Skill[], experienceId: string): Skill[] =>
    skills.filter((s) => s.experienceIds.includes(experienceId));
