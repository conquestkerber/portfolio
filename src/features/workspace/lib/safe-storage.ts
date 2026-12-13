import { type StateStorage } from "zustand/middleware";

export const safeLocalStorage: StateStorage = {
    getItem: (name) => {
        try {
            return window.localStorage.getItem(name);
        } catch {
            return null;
        }
    },
    setItem: (name, value) => {
        try {
            window.localStorage.setItem(name, value);
        } catch {
            // Private mode or full quota: keep working without persistence.
        }
    },
    removeItem: (name) => {
        try {
            window.localStorage.removeItem(name);
        } catch {
            // Same as above.
        }
    },
};
