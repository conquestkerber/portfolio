import { closeTab, openTab, sanitizeTabs } from "./tabs";

describe("openTab", () => {
    it("appends when nothing is active", () => {
        expect(openTab(["a"], "b")).toEqual(["a", "b"]);
    });

    it("inserts after the active tab", () => {
        expect(openTab(["a", "b", "c"], "x", "a")).toEqual(["a", "x", "b", "c"]);
    });

    it("never duplicates", () => {
        expect(openTab(["a", "b"], "a", "b")).toEqual(["a", "b"]);
    });
});

describe("closeTab", () => {
    it("activates the right neighbour when closing the active tab", () => {
        expect(closeTab(["a", "b", "c"], "b", "b")).toEqual({ tabs: ["a", "c"], nextActive: "c" });
    });

    it("falls back to the left neighbour for the last tab", () => {
        expect(closeTab(["a", "b", "c"], "c", "c")).toEqual({ tabs: ["a", "b"], nextActive: "b" });
    });

    it("keeps the active tab when closing another one", () => {
        expect(closeTab(["a", "b", "c"], "a", "c")).toEqual({ tabs: ["b", "c"], nextActive: null });
    });

    it("returns no fallback when the only tab closes", () => {
        expect(closeTab(["a"], "a", "a")).toEqual({ tabs: [], nextActive: null });
    });

    it("ignores unknown ids", () => {
        expect(closeTab(["a"], "zzz", "a")).toEqual({ tabs: ["a"], nextActive: null });
    });
});

describe("sanitizeTabs", () => {
    it("removes invalid, non-string and duplicate ids", () => {
        expect(sanitizeTabs(["a", 1, "gone", "a", null, "b"], (id) => id !== "gone")).toEqual(["a", "b"]);
    });
});
