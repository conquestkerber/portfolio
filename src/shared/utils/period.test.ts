import {
    compareByStartDesc,
    formatDuration,
    formatPeriod,
    formatYearMonth,
    monthsInPeriod,
    periodsOverlap,
} from "./period";

const NOW = new Date(2026, 11, 11); // 11 Dec 2026

describe("period helpers", () => {
    it("formats months and periods", () => {
        expect(formatYearMonth("2023-07")).toBe("Jul 2023");
        expect(formatPeriod({ start: "2023-09", end: "2024-06" })).toBe("Sep 2023 – Jun 2024");
        expect(formatPeriod({ start: "2023-07", end: null })).toBe("Jul 2023 – Present");
    });

    it("counts months inclusively, using today for ongoing periods", () => {
        expect(monthsInPeriod({ start: "2023-09", end: "2024-06" })).toBe(10);
        expect(monthsInPeriod({ start: "2022-09", end: "2023-06" })).toBe(10);
        expect(monthsInPeriod({ start: "2023-07", end: null }, NOW)).toBe(42);
    });

    it("formats durations", () => {
        expect(formatDuration(10)).toBe("10 mos");
        expect(formatDuration(12)).toBe("1 yr");
        expect(formatDuration(42)).toBe("3 yrs 6 mos");
        expect(formatDuration(1)).toBe("1 mo");
    });

    it("detects overlapping engagements", () => {
        expect(periodsOverlap({ start: "2023-07", end: null }, { start: "2023-09", end: "2024-06" }, NOW)).toBe(true);
        expect(periodsOverlap({ start: "2022-09", end: "2023-06" }, { start: "2023-07", end: null }, NOW)).toBe(false);
    });

    it("sorts most recent first", () => {
        const sorted = [
            { start: "2022-09" as const, end: null },
            { start: "2023-09" as const, end: null },
        ].sort(compareByStartDesc);
        expect(sorted[0]?.start).toBe("2023-09");
    });

    it("rejects malformed values", () => {
        expect(() => formatYearMonth("2023-13")).toThrow();
    });
});
