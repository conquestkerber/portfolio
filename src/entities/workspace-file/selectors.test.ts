import {
    allFiles,
    ancestorIds,
    findFileByRoute,
    findNodeByRoute,
    flattenTree,
    tabLabel,
    visibleRows,
} from "./selectors";
import { type WorkspaceNode } from "./types";

const tree: WorkspaceNode[] = [
    { kind: "file", id: "README.md", name: "README.md", title: "Home", route: "/", section: "home" },
    {
        kind: "folder",
        id: "projects/",
        name: "projects",
        title: "Projects",
        route: "/projects",
        section: "projects",
        children: [
            {
                kind: "folder",
                id: "projects/personal/",
                name: "personal",
                title: "Personal",
                section: "projects",
                children: [
                    {
                        kind: "file",
                        id: "projects/personal/3p.md",
                        name: "3p.md",
                        title: "3P",
                        route: "/projects/3p",
                        section: "projects",
                    },
                ],
            },
        ],
    },
];

describe("workspace-file selectors", () => {
    it("flattens the whole tree with levels and parents", () => {
        expect(flattenTree(tree).map((r) => [r.node.id, r.level, r.parentId])).toEqual([
            ["README.md", 1, null],
            ["projects/", 1, null],
            ["projects/personal/", 2, "projects/"],
            ["projects/personal/3p.md", 3, "projects/personal/"],
        ]);
    });

    it("lists only rows inside expanded folders", () => {
        expect(visibleRows(tree, new Set()).map((r) => r.node.id)).toEqual(["README.md", "projects/"]);
        expect(visibleRows(tree, new Set(["projects/"])).map((r) => r.node.id)).toHaveLength(3);
        expect(visibleRows(tree, new Set(["projects/", "projects/personal/"])).map((r) => r.node.id)).toHaveLength(4);
    });

    it("resolves routes to files and folders, ignoring trailing slashes", () => {
        expect(findFileByRoute(tree, "/projects/3p/")?.id).toBe("projects/personal/3p.md");
        expect(findFileByRoute(tree, "/projects")).toBeUndefined();
        expect(findNodeByRoute(tree, "/projects")?.id).toBe("projects/");
        expect(findNodeByRoute(tree, "/nope")).toBeUndefined();
    });

    it("computes ancestors and tab labels", () => {
        expect(ancestorIds("projects/personal/3p.md")).toEqual(["projects/", "projects/personal/"]);
        expect(ancestorIds("README.md")).toEqual([]);
        expect(ancestorIds("projects/")).toEqual([]);
        expect(ancestorIds("projects/personal/")).toEqual(["projects/"]);
        const file = allFiles(tree).find((f) => f.id === "projects/personal/3p.md");
        expect(file && tabLabel(file)).toBe("projects/3p.md");
    });
});
