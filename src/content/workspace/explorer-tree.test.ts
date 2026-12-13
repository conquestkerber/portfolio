import { allFiles, flattenTree } from "@/entities/workspace-file";

import { explorerTree } from "./explorer-tree";

describe("explorer tree content", () => {
    const rows = flattenTree(explorerTree);

    it("uses unique, stable ids", () => {
        const ids = rows.map((r) => r.node.id);
        expect(new Set(ids).size).toBe(ids.length);
    });

    it("nests ids under their parent folder path", () => {
        rows.forEach(({ node, parentId }) => {
            if (parentId) expect(node.id.startsWith(parentId)).toBe(true);
            expect(node.id.endsWith("/")).toBe(node.kind === "folder");
        });
    });

    it("gives every node a unique route", () => {
        const routes = rows.flatMap(({ node }) => (node.route ? [node.route] : []));
        expect(new Set(routes).size).toBe(routes.length);
    });

    it("contains the structure from the product brief", () => {
        const ids = allFiles(explorerTree).map((f) => f.id);
        expect(ids).toEqual(
            expect.arrayContaining([
                "README.md",
                "about.tsx",
                "experience/tyllo.md",
                "experience/tenfore.md",
                "experience/art-of-dev.md",
                "projects/personal/3p-travel.md",
                "projects/academic/hospital-system.md",
                "skills/frontend.ts",
                "workflow.md",
                "education.json",
                "languages.json",
                "contact.tsx",
                "resume.pdf",
            ])
        );
    });
});
