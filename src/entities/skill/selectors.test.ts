import { filterSkills, findSkillByName, isExperienceLevel, skillsForExperience, skillsForProject } from "./selectors";
import { type Skill } from "./types";

const s = (id: string, name: string, extra: Partial<Skill> = {}): Skill => ({
    id,
    name,
    category: "frontend",
    experience: "personal",
    projectIds: [],
    experienceIds: [],
    ...extra,
});

const items = [
    s("rtk", "RTK Query", {
        category: "state-data",
        experience: "professional",
        experienceIds: ["tyllo"],
        projectIds: ["n1"],
    }),
    s("redux", "Redux Toolkit", {
        category: "state-data",
        aliases: ["Redux"],
        experience: "professional",
        experienceIds: ["tyllo"],
    }),
    s("next", "Next.js", { aliases: ["NextJs"] }),
];

describe("skill selectors", () => {
    it("resolves names and aliases case-insensitively", () => {
        expect(findSkillByName(items, "redux")?.id).toBe("redux");
        expect(findSkillByName(items, " nextjs ")?.id).toBe("next");
        expect(findSkillByName(items, "Angular")).toBeUndefined();
    });

    it("filters by category, experience and query (including aliases)", () => {
        expect(filterSkills(items, { category: "state-data" }).map((x) => x.id)).toEqual(["rtk", "redux"]);
        expect(filterSkills(items, { experience: "personal" }).map((x) => x.id)).toEqual(["next"]);
        expect(filterSkills(items, { query: "redux" }).map((x) => x.id)).toEqual(["redux"]);
        expect(filterSkills(items, { query: "nextjs" }).map((x) => x.id)).toEqual(["next"]);
    });

    it("finds skills by project and experience", () => {
        expect(skillsForProject(items, "n1").map((x) => x.id)).toEqual(["rtk"]);
        expect(skillsForExperience(items, "tyllo").map((x) => x.id)).toEqual(["rtk", "redux"]);
    });

    it("validates experience levels from URLs", () => {
        expect(isExperienceLevel("academic")).toBe(true);
        expect(isExperienceLevel("expert")).toBe(false);
    });
});
