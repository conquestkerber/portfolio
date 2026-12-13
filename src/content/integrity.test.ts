import { education } from "@/content/education/education";
import { experience } from "@/content/experience/experience";
import { profile } from "@/content/profile/profile";
import { projects } from "@/content/projects/projects";
import { explorerTree } from "@/content/workspace/explorer-tree";
import { allFiles } from "@/entities/workspace-file";

const projectIds = new Set(projects.map((p) => p.id));
const experienceIds = new Set(experience.map((e) => e.id));
const fileIds = new Set(allFiles(explorerTree).map((f) => f.id));

describe("content integrity", () => {
    it("uses unique ids", () => {
        expect(projectIds.size).toBe(projects.length);
        expect(experienceIds.size).toBe(experience.length);
    });

    it("links experience ↔ projects in both directions", () => {
        experience.forEach((e) => {
            e.projectIds.forEach((id) => {
                expect(projectIds.has(id), `${e.id} → ${id}`).toBe(true);
                expect(projects.find((p) => p.id === id)?.experienceId).toBe(e.id);
            });
        });
        projects.forEach((p) => {
            if (p.experienceId) expect(experienceIds.has(p.experienceId), `${p.id} → ${p.experienceId}`).toBe(true);
        });
    });

    it("links education to academic projects only", () => {
        education
            .flatMap((e) => e.projectIds)
            .forEach((id) => {
                expect(projects.find((p) => p.id === id)?.category).toBe("academic");
            });
    });

    it("has an explorer file for every project and experience entry", () => {
        projects.forEach((p) => {
            expect(fileIds.has(`projects/${p.category}/${p.id}.md`), p.id).toBe(true);
        });
        experience.forEach((e) => {
            expect(fileIds.has(`experience/${e.id}.md`), e.id).toBe(true);
        });
    });

    it("features Cumulus, Forbes Adria, TenFore and 3P", () => {
        expect(projects.filter((p) => p.featured).map((p) => p.id)).toEqual([
            "n1",
            "forbes-adria",
            "tenfore-back-office",
            "3p-travel",
        ]);
    });

    it("keeps periods from the CV", () => {
        expect(experience.map((e) => [e.id, e.role, e.period.start, e.period.end])).toEqual([
            ["tyllo", "Mobile Developer", "2023-07", null],
            ["tenfore", "Frontend Developer", "2023-09", "2024-06"],
            ["art-of-dev", "Frontend Developer", "2022-09", "2023-06"],
        ]);
    });

    it("publishes no phone number", () => {
        const text = JSON.stringify({ profile, experience, projects, education }).replace(/https:\/\/[^"]+/g, "");
        expect(text).not.toMatch(/\+?\d[\d\s/-]{7,}\d/);
    });
});
