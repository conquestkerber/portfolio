import { allTechnologies, filterProjects, isProjectCategory } from "./selectors";
import { type ProjectSummary } from "./types";

const p = (
    id: string,
    category: ProjectSummary["category"],
    technologies: string[],
    extra: Partial<ProjectSummary> = {}
): ProjectSummary => ({
    id,
    title: id,
    category,
    status: "completed",
    summary: `${id} summary`,
    technologies,
    context: "ctx",
    accent: "neutral",
    monogram: "X",
    ...extra,
});

const items = [
    p("academic-1", "academic", ["SQL"]),
    p("personal-1", "personal", ["React", "Expo"]),
    p("pro-1", "professional", ["React Native"]),
    p("featured-personal", "personal", ["React Native", "Supabase"], { featured: true, summary: "travel planner" }),
];

describe("project selectors", () => {
    it("orders featured first, then professional → personal → academic", () => {
        expect(filterProjects(items, {}).map((x) => x.id)).toEqual([
            "featured-personal",
            "pro-1",
            "personal-1",
            "academic-1",
        ]);
    });

    it("filters by category, technology and query together", () => {
        expect(filterProjects(items, { category: "personal" }).map((x) => x.id)).toEqual([
            "featured-personal",
            "personal-1",
        ]);
        expect(filterProjects(items, { technology: "React Native" }).map((x) => x.id)).toEqual([
            "featured-personal",
            "pro-1",
        ]);
        expect(filterProjects(items, { query: "TRAVEL supabase" }).map((x) => x.id)).toEqual(["featured-personal"]);
        expect(filterProjects(items, { category: "academic", technology: "React" })).toEqual([]);
    });

    it("lists distinct technologies alphabetically", () => {
        expect(allTechnologies(items)).toEqual(["Expo", "React", "React Native", "SQL", "Supabase"]);
    });

    it("validates categories from URLs", () => {
        expect(isProjectCategory("personal")).toBe(true);
        expect(isProjectCategory("secret")).toBe(false);
        expect(isProjectCategory(null)).toBe(false);
    });
});
