import { paletteItems, searchPalette } from "./palette-items";

describe("command palette search", () => {
    it("covers pages, projects, experience, skills and terminal commands", () => {
        const groups = new Set(paletteItems.map((i) => i.group));
        expect([...groups]).toEqual(["Pages", "Projects", "Experience", "Skills", "Terminal"]);
        expect(new Set(paletteItems.map((i) => i.id)).size).toBe(paletteItems.length);
    });

    it("finds items across groups with AND semantics", () => {
        const labels = searchPalette(paletteItems, "rtk").map((i) => i.label);
        expect(labels).toContain("RTK Query");
        expect(searchPalette(paletteItems, "tyllo mobile").map((i) => i.id)).toContain("experience:tyllo");
        expect(searchPalette(paletteItems, "run help").map((i) => i.action)).toContainEqual({
            type: "terminal",
            command: "help",
        });
    });

    it("limits results and returns nothing for nonsense", () => {
        expect(searchPalette(paletteItems, "").length).toBeLessThanOrEqual(40);
        expect(searchPalette(paletteItems, "zzzzqqq")).toEqual([]);
    });
});
