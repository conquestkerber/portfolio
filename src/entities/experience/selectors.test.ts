import { concurrentWith, experienceDuration, findExperience, isCurrent, sortExperience } from "./selectors";
import { type Experience } from "./types";

const make = (id: string, start: `${number}-${number}`, end: `${number}-${number}` | null): Experience => ({
    id,
    company: id,
    role: "Dev",
    period: { start, end },
    summary: "",
    technologies: [],
    projectIds: [],
});

const NOW = new Date(2026, 11, 11);
const items = [make("old", "2022-09", "2023-06"), make("current", "2023-07", null), make("side", "2023-09", "2024-06")];

describe("experience selectors", () => {
    it("sorts most recent first", () => {
        expect(sortExperience(items).map((e) => e.id)).toEqual(["side", "current", "old"]);
    });

    it("finds by id and detects current roles", () => {
        expect(findExperience(items, "side")?.id).toBe("side");
        expect(findExperience(items, "nope")).toBeUndefined();
        expect(isCurrent(items[1]!)).toBe(true);
    });

    it("computes duration and concurrency", () => {
        expect(experienceDuration(items[1]!, NOW)).toBe("3 yrs 6 mos");
        expect(concurrentWith(items, items[1]!, NOW).map((e) => e.id)).toEqual(["side"]);
        expect(concurrentWith(items, items[0]!, NOW)).toEqual([]);
    });
});
