import { experience } from "@/content/experience/experience";
import { projects } from "@/content/projects/projects";
import { explorerTree } from "@/content/workspace/explorer-tree";
import { findSkillByName } from "@/entities/skill";
import { allFiles } from "@/entities/workspace-file";

import { coreSkillIds, skillCategories, skills } from "./skills";

const projectIds = new Set(projects.map((p) => p.id));
const experienceIds = new Set(experience.map((e) => e.id));
const NON_SKILL_TAGS = new Set(["Muvizu"]);
const PORTFOLIO_STACK = ["Vite", "Tailwind CSS", "Zustand", "Vitest", "Playwright"];

describe("skills inventory", () => {
    it("uses unique ids and unambiguous names/aliases", () => {
        expect(new Set(skills.map((s) => s.id)).size).toBe(skills.length);
        const names = skills.flatMap((s) => [s.name, ...(s.aliases ?? [])].map((n) => n.toLowerCase()));
        expect(new Set(names).size).toBe(names.length);
    });

    it("references existing projects and experience only", () => {
        skills.forEach((s) => {
            s.projectIds.forEach((id) => {
                expect(projectIds.has(id), `${s.id} → ${id}`).toBe(true);
            });
            s.experienceIds.forEach((id) => {
                expect(experienceIds.has(id), `${s.id} → ${id}`).toBe(true);
            });
        });
    });

    it("derives the level from the strongest evidence", () => {
        skills.forEach((s) => {
            expect(s.experience === "professional", s.id).toBe(s.experienceIds.length > 0);
        });
        expect(skills.find((s) => s.id === "expo")?.experience).toBe("personal");
        expect(skills.find((s) => s.id === "uml")?.experience).toBe("academic");
    });

    it("never presents the portfolio's own stack as professional experience", () => {
        PORTFOLIO_STACK.forEach((name) => {
            expect(findSkillByName(skills, name)?.experience, name).not.toBe("professional");
        });
    });

    it("maps every project and experience technology to a skill", () => {
        const techs = [...projects.flatMap((p) => p.technologies), ...experience.flatMap((e) => e.technologies)];
        techs
            .filter((t) => !NON_SKILL_TAGS.has(t))
            .forEach((tech) => {
                expect(findSkillByName(skills, tech), tech).toBeDefined();
            });
    });

    it("has core technologies, populated categories and explorer files", () => {
        coreSkillIds.forEach((id) => {
            expect(
                skills.some((s) => s.id === id),
                id
            ).toBe(true);
        });
        const files = new Set(allFiles(explorerTree).map((f) => f.id));
        skillCategories.forEach((c) => {
            expect(
                skills.some((s) => s.category === c.id),
                c.id
            ).toBe(true);
            expect(files.has(`skills/${c.id}.ts`), c.id).toBe(true);
        });
    });
});
