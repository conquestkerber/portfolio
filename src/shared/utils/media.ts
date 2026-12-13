export const BREAKPOINTS = {
    md: "(min-width: 48rem)",
    lg: "(min-width: 64rem)",
    xl: "(min-width: 80rem)",
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

const canMatch = (): boolean => typeof window !== "undefined" && typeof window.matchMedia === "function";

export const matchesBreakpoint = (breakpoint: Breakpoint): boolean =>
    canMatch() ? window.matchMedia(BREAKPOINTS[breakpoint]).matches : true;

export const subscribeBreakpoint = (breakpoint: Breakpoint, onChange: () => void): (() => void) => {
    if (!canMatch()) return () => undefined;
    const query = window.matchMedia(BREAKPOINTS[breakpoint]);
    query.addEventListener("change", onChange);
    return () => {
        query.removeEventListener("change", onChange);
    };
};
