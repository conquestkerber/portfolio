import { experiencePath, projectPath, ROUTES } from "./routes";

describe("route constants", () => {
    it("uses unique, absolute paths", () => {
        const paths = Object.values(ROUTES);
        expect(new Set(paths).size).toBe(paths.length);
        paths.forEach((path) => {
            expect(path.startsWith("/")).toBe(true);
        });
    });

    it("builds detail paths from stable identifiers", () => {
        expect(projectPath("3p-travel")).toBe("/projects/3p-travel");
        expect(experiencePath("tyllo")).toBe("/experience/tyllo");
    });

    it("encodes unsafe identifier characters", () => {
        expect(projectPath("a b/c")).toBe("/projects/a%20b%2Fc");
    });
});
