import { type FeatureStatus, type ProjectCategory, type ProjectStatus, type ProjectSummary } from "./types";

export const PROJECT_CATEGORY_LABEL: Record<ProjectCategory, string> = {
    professional: "Professional Project",
    personal: "Personal Project",
    academic: "Academic Project",
};

export const PROJECT_CATEGORY_PLURAL: Record<ProjectCategory, string> = {
    professional: "Professional",
    personal: "Personal",
    academic: "Academic",
};

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
    "in-development": "In Development",
    maintained: "Maintained",
    completed: "Completed",
};

export const FEATURE_STATUS_LABEL: Record<FeatureStatus, string> = {
    implemented: "Implemented",
    "in-progress": "In progress",
    planned: "Planned",
};

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = ["professional", "personal", "academic"];

export const featuredProjects = <T extends ProjectSummary>(items: readonly T[]): T[] => items.filter((p) => p.featured);

export const findProject = <T extends ProjectSummary>(items: readonly T[], id: string): T | undefined =>
    items.find((p) => p.id === id);

export const projectsByIds = <T extends ProjectSummary>(items: readonly T[], ids: readonly string[]): T[] =>
    ids.flatMap((id) => {
        const project = findProject(items, id);
        return project ? [project] : [];
    });

export const allTechnologies = (items: readonly ProjectSummary[]): string[] =>
    [...new Set(items.flatMap((p) => p.technologies))].sort((a, b) =>
        a.localeCompare(b, "en", { sensitivity: "base" })
    );

export interface ProjectFilter {
    category?: ProjectCategory | null;
    technology?: string | null;
    query?: string;
}

export const filterProjects = <T extends ProjectSummary>(
    items: readonly T[],
    { category, technology, query = "" }: ProjectFilter
): T[] => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const rank = (p: T) => (p.featured ? 0 : 1 + PROJECT_CATEGORIES.indexOf(p.category));
    return items
        .filter((p) => !category || p.category === category)
        .filter((p) => !technology || p.technologies.includes(technology))
        .filter((p) => {
            if (!terms.length) return true;
            const haystack = [p.title, p.featuredTitle ?? "", p.summary, p.context, ...p.technologies]
                .join(" ")
                .toLowerCase();
            return terms.every((t) => haystack.includes(t));
        })
        .map((p, index) => ({ p, index }))
        .sort((a, b) => rank(a.p) - rank(b.p) || a.index - b.index)
        .map(({ p }) => p);
};

export const isProjectCategory = (value: string | null): value is ProjectCategory =>
    value !== null && (PROJECT_CATEGORIES as readonly string[]).includes(value);
