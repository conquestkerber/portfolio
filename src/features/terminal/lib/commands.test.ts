import { complete, COMMAND_NAMES, MAX_INPUT_LENGTH, runCommand, tokenize } from "./commands";

describe("terminal commands", () => {
    it("supports every required command", () => {
        [
            "help",
            "whoami",
            "about",
            "experience",
            "projects",
            "skills",
            "education",
            "workflow",
            "contact",
            "resume",
            "clear",
        ].forEach((c) => {
            expect(COMMAND_NAMES).toContain(c);
        });
    });

    it("tokenises safely and is case-insensitive for command names", () => {
        expect(tokenize("  project   3p  ")).toEqual(["project", "3p"]);
        expect(runCommand("WHOAMI").lines[0]).toEqual({ kind: "heading", text: "Stefan Mladenovic" });
    });

    it("never evaluates input", () => {
        const result = runCommand("alert(1); process.exit()");
        expect(result.lines[0]).toEqual({ kind: "error", text: "command not found: alert(1);" });
        expect(result.navigate).toBeUndefined();
    });

    it("rejects oversized input", () => {
        expect(runCommand("x".repeat(MAX_INPUT_LENGTH + 1)).lines[0]?.kind).toBe("error");
    });

    it("resolves project aliases and ids to navigation", () => {
        expect(runCommand("project 3p").navigate).toBe("/projects/3p-travel");
        expect(runCommand("project nova").navigate).toBe("/projects/nova");
        expect(runCommand("project n1").navigate).toBe("/projects/n1");
        expect(runCommand("project unknown").lines[0]?.kind).toBe("error");
        expect(runCommand("project").lines[0]?.kind).toBe("error");
    });

    it("shows skills by id or name and selects them", () => {
        const r = runCommand("skill react-native");
        expect(r.navigate).toBe("/skills?skill=react-native");
        expect(r.lines).toContainEqual({ kind: "text", text: "Professional Experience" });
        expect(runCommand("skill rtk query").navigate).toBe("/skills?skill=rtk-query");
        expect(runCommand("skill cobol").lines[0]?.kind).toBe("error");
    });

    it("navigates for page commands and clears", () => {
        expect(runCommand("resume").navigate).toBe("/resume");
        expect(runCommand("workflow").navigate).toBe("/workflow");
        expect(runCommand("about").navigate).toBe("/about");
        expect(runCommand("clear").clear).toBe(true);
        expect(runCommand("").lines).toEqual([]);
    });

    it("prints structured information", () => {
        expect(runCommand("experience").lines.filter((l) => l.kind === "item")).toHaveLength(3);
        expect(runCommand("contact").lines).toContainEqual(expect.objectContaining({ detail: "stefanm355@gmail.com" }));
        expect(JSON.stringify(runCommand("education"))).toContain("Professional working proficiency");
    });

    it("completes commands and arguments", () => {
        expect(complete("who")).toBe("whoami ");
        expect(complete("pro")).toBe("project");
        expect(complete("project 3")).toBe("project 3p");
        expect(complete("skill rtk")).toBe("skill rtk-query");
        expect(complete("zzz")).toBe("zzz");
    });
});
