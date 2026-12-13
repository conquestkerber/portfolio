export type YearMonth = `${number}-${number}`;

export interface Period {
    start: YearMonth;
    end: YearMonth | null;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

const parse = (value: YearMonth): { year: number; month: number } => {
    const [year, month] = value.split("-").map(Number);
    if (!year || !month || month < 1 || month > 12) throw new Error(`Invalid year-month: ${value}`);
    return { year, month };
};

export const toYearMonth = (date: Date): YearMonth =>
    `${String(date.getFullYear())}-${String(date.getMonth() + 1).padStart(2, "0")}` as YearMonth;

export const formatYearMonth = (value: YearMonth): string => {
    const { year, month } = parse(value);
    return `${MONTHS[month - 1] ?? ""} ${String(year)}`;
};

export const formatPeriod = ({ start, end }: Period): string =>
    `${formatYearMonth(start)} – ${end ? formatYearMonth(end) : "Present"}`;

export const monthsInPeriod = ({ start, end }: Period, now: Date = new Date()): number => {
    const s = parse(start);
    const e = parse(end ?? toYearMonth(now));
    return Math.max(0, (e.year - s.year) * 12 + (e.month - s.month) + 1);
};

export const formatDuration = (months: number): string => {
    const years = Math.floor(months / 12);
    const rest = months % 12;
    const parts = [
        years ? `${String(years)} ${years === 1 ? "yr" : "yrs"}` : "",
        rest ? `${String(rest)} ${rest === 1 ? "mo" : "mos"}` : "",
    ].filter(Boolean);
    return parts.join(" ") || "< 1 mo";
};

export const compareByStartDesc = (a: Period, b: Period): number => b.start.localeCompare(a.start);

export const periodsOverlap = (a: Period, b: Period, now: Date = new Date()): boolean => {
    const end = (p: Period) => p.end ?? toYearMonth(now);
    return a.start <= end(b) && b.start <= end(a);
};
