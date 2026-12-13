export interface ExternalLink {
    label: string;
    url: string;
}

export const isSafeExternalUrl = (value: string): boolean => {
    try {
        const url = new URL(value);
        return url.protocol === "https:" && Boolean(url.hostname);
    } catch {
        return false;
    }
};

export const validLinks = (links: readonly ExternalLink[] | undefined): ExternalLink[] =>
    (links ?? []).filter((link) => isSafeExternalUrl(link.url));
