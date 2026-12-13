import { isSafeExternalUrl, validLinks } from "./links";

describe("external links", () => {
    it("accepts only https URLs", () => {
        expect(isSafeExternalUrl("https://github.com/x/y")).toBe(true);
        expect(isSafeExternalUrl("http://example.com")).toBe(false);
        expect(isSafeExternalUrl("javascript:alert(1)")).toBe(false);
        expect(isSafeExternalUrl("")).toBe(false);
    });

    it("drops invalid links", () => {
        const links = [
            { label: "ok", url: "https://github.com/x" },
            { label: "empty", url: "" },
        ];
        expect(validLinks(links).map((l) => l.label)).toEqual(["ok"]);
    });
});
