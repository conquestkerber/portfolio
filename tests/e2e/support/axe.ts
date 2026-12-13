import { createRequire } from "node:module";
import path from "node:path";

import { expect, type Page } from "@playwright/test";

const requireFromRoot = createRequire(path.join(process.cwd(), "package.json"));
const AXE_SCRIPT = requireFromRoot.resolve("axe-core/axe.min.js");

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

interface AxeViolation {
    id: string;
    impact: string | null;
    help: string;
    nodes: { target: string[] }[];
}

declare global {
    interface Window {
        axe: { run: (context: Document, options: object) => Promise<{ violations: AxeViolation[] }> };
    }
}

export async function expectNoA11yViolations(page: Page, label = page.url()): Promise<void> {
    await page.addScriptTag({ path: AXE_SCRIPT });
    const violations = await page.evaluate(
        async (tags) => (await window.axe.run(document, { runOnly: tags })).violations,
        TAGS
    );
    const summary = violations.map(
        (v) => `${v.id} (${v.impact ?? "n/a"}) ×${v.nodes.length}: ${v.help} — ${v.nodes[0]?.target.join(" ") ?? ""}`
    );
    expect(summary, `axe violations on ${label}`).toEqual([]);
}

export async function expectNoHorizontalOverflow(page: Page): Promise<void> {
    const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow, "page scrolls horizontally").toBe(false);
}
