const DEFAULT_WIDTH = 1440;
const ROOT_FONT_SIZE = 16;

let width = DEFAULT_WIDTH;
const queries = new Set<FakeMediaQueryList>();

const minWidth = (query: string): number | null => {
    const match = /min-width:\s*([\d.]+)(px|rem)/.exec(query);
    if (!match?.[1]) return null;
    const value = Number(match[1]);
    return match[2] === "rem" ? value * ROOT_FONT_SIZE : value;
};

class FakeMediaQueryList extends EventTarget {
    readonly media: string;
    onchange: ((event: Event) => void) | null = null;
    matches: boolean;

    constructor(media: string) {
        super();
        this.media = media;
        this.matches = this.evaluate();
        queries.add(this);
    }

    evaluate(): boolean {
        const min = minWidth(this.media);
        return min === null ? false : width >= min;
    }

    addListener(listener: (event: Event) => void): void {
        this.addEventListener("change", listener);
    }

    removeListener(listener: (event: Event) => void): void {
        this.removeEventListener("change", listener);
    }
}

export function installMatchMedia(): void {
    Object.defineProperty(window, "matchMedia", {
        configurable: true,
        writable: true,
        value: (query: string) => new FakeMediaQueryList(query),
    });
}

export function setViewportWidth(next: number): void {
    width = next;
    for (const query of queries) {
        const matches = query.evaluate();
        if (matches !== query.matches) {
            query.matches = matches;
            const event = new Event("change");
            query.dispatchEvent(event);
            query.onchange?.(event);
        }
    }
}

export function resetViewport(): void {
    setViewportWidth(DEFAULT_WIDTH);
    queries.clear();
}
