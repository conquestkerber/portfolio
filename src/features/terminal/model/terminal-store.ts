import { create } from "zustand";

import { runCommand, type OutputLine } from "../lib/commands";

export interface TerminalEntry {
    id: number;
    input: string;
    lines: OutputLine[];
}

interface TerminalState {
    entries: TerminalEntry[];
    history: string[];
    pending: string | null;
    run: (input: string) => void;
    flush: () => string | undefined;
    reset: () => void;
}

let nextId = 1;
const welcome = (): TerminalEntry[] => [{ id: 0, input: "help", lines: runCommand("help").lines }];

export const useTerminalStore = create<TerminalState>()((set, get) => ({
    entries: welcome(),
    history: [],
    pending: null,
    run: (input) => {
        set({ pending: input });
    },
    flush: () => {
        const input = get().pending;
        if (input === null) return undefined;
        const result = runCommand(input);
        const trimmed = input.trim();
        set((s) => ({
            pending: null,
            history: trimmed && s.history.at(-1) !== trimmed ? [...s.history, trimmed].slice(-50) : s.history,
            entries: result.clear ? [] : [...s.entries, { id: nextId++, input, lines: result.lines }].slice(-100),
        }));
        return result.navigate;
    },
    reset: () => {
        set({ entries: welcome(), history: [], pending: null });
    },
}));
