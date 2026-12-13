import { useSyncExternalStore } from "react";

import { matchesBreakpoint, subscribeBreakpoint, type Breakpoint } from "@/shared/utils/media";

export function useBreakpoint(breakpoint: Breakpoint): boolean {
    return useSyncExternalStore(
        (onChange) => subscribeBreakpoint(breakpoint, onChange),
        () => matchesBreakpoint(breakpoint)
    );
}
