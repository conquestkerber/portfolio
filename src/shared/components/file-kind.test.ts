import { fileKindFromName } from "./file-kind";

describe("fileKindFromName", () => {
    it.each([
        ["README.md", "md"],
        ["about.tsx", "tsx"],
        ["frontend.ts", "ts"],
        ["education.json", "json"],
        ["resume.pdf", "pdf"],
        ["projects/", "folder"],
        ["experience/tyllo.md", "md"],
        ["unknown.xyz", "md"],
    ])("%s → %s", (name, kind) => {
        expect(fileKindFromName(name)).toBe(kind);
    });
});
