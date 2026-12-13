import { expect, test } from "@playwright/test";

import { expectNoA11yViolations, expectNoHorizontalOverflow } from "./support/axe.ts";

const PAGES = [
    "/",
    "/about",
    "/experience",
    "/experience/tyllo",
    "/projects",
    "/projects/3p-travel",
    "/skills",
    "/skills/frontend",
    "/workflow",
    "/education",
    "/languages",
    "/contact",
    "/resume",
    "/does-not-exist",
];

test.describe("accessibility", () => {
    for (const path of PAGES) {
        test(`axe: ${path}`, async ({ page }) => {
            await page.goto(path);
            await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
            await expectNoA11yViolations(page, path);
            await expectNoHorizontalOverflow(page);
        });
    }

    test("axe: command palette", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await page.keyboard.press("Control+k");
        await page.getByRole("combobox").fill("react");
        await expectNoA11yViolations(page, "command palette");
    });
});
