export const openTab = (tabs: readonly string[], id: string, activeId?: string | null): string[] => {
    if (tabs.includes(id)) return [...tabs];
    const activeIndex = activeId ? tabs.indexOf(activeId) : -1;
    if (activeIndex === -1) return [...tabs, id];
    return [...tabs.slice(0, activeIndex + 1), id, ...tabs.slice(activeIndex + 1)];
};

export interface CloseResult {
    tabs: string[];
    nextActive: string | null;
}

export const closeTab = (tabs: readonly string[], id: string, activeId: string | null): CloseResult => {
    const index = tabs.indexOf(id);
    if (index === -1) return { tabs: [...tabs], nextActive: null };
    const next = tabs.filter((tab) => tab !== id);
    if (id !== activeId) return { tabs: next, nextActive: null };
    return { tabs: next, nextActive: next[index] ?? next[index - 1] ?? null };
};

export const sanitizeTabs = (tabs: readonly unknown[], isValid: (id: string) => boolean): string[] => [
    ...new Set(tabs.filter((tab): tab is string => typeof tab === "string" && isValid(tab))),
];
