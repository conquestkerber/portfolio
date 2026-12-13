export type Accent = "news" | "travel" | "finance" | "archive" | "neutral";

export const accentVar = (accent: Accent): string => `var(--color-accent-${accent})`;
