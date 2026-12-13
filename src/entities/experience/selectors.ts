import { compareByStartDesc, formatDuration, monthsInPeriod, periodsOverlap } from "@/shared/utils/period";

import { type Experience } from "./types";

export const sortExperience = (items: readonly Experience[]): Experience[] =>
    [...items].sort((a, b) => compareByStartDesc(a.period, b.period));

export const findExperience = (items: readonly Experience[], id: string): Experience | undefined =>
    items.find((item) => item.id === id);

export const experienceDuration = (item: Experience, now?: Date): string =>
    formatDuration(monthsInPeriod(item.period, now));

export const concurrentWith = (items: readonly Experience[], item: Experience, now?: Date): Experience[] =>
    items.filter((other) => other.id !== item.id && periodsOverlap(other.period, item.period, now));

export const isCurrent = (item: Experience): boolean => item.period.end === null;
