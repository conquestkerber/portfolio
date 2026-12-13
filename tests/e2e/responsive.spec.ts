import { expect, test } from "@playwright/test";

import { expectNoA11yViolations, expectNoHorizontalOverflow } from "./support/axe.ts";

test.describe("mobile drawers (390px)", () => {
    test.use({ viewport: { width: 390, height: 844 } });

    test("menu drawer: navigation, explorer, focus trap and focus return", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        const menuButton = page.getByRole("button", { name: "Open menu" });
        await menuButton.click();

        const menu = page.getByRole("dialog", { name: "Menu" });
        await expect(menu).toBeVisible();
        await expect(menu.getByRole("tree")).toBeVisible();
        await expectNoA11yViolations(page, "menu drawer");

        await page.keyboard.press("Escape");
        await expect(menu).toBeHidden();
        await expect(menuButton).toBeFocused();

        await menuButton.click();
        await menu.getByRole("treeitem", { name: /about\.tsx/ }).click();
        await expect(page).toHaveURL(/\/about$/);
        await expect(menu).toBeHidden();
        await expectNoHorizontalOverflow(page);
    });

    test("tools drawer runs the terminal", async ({ page }) => {
        await page.goto("/");
        await page.getByRole("button", { name: "Show developer tools panel" }).click();
        const tools = page.getByRole("dialog", { name: "Developer tools" });
        await tools.getByRole("textbox", { name: "Terminal command" }).fill("whoami");
        await page.keyboard.press("Enter");
        await expect(tools.getByText("Frontend & Mobile Developer")).toBeVisible();
        await expectNoA11yViolations(page, "tools drawer");

        await tools.getByRole("textbox", { name: "Terminal command" }).fill("about");
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL(/\/about$/);
        await expect(tools).toBeHidden();
    });

    test("inspector drawer and search are reachable", async ({ page }) => {
        await page.goto("/projects/3p-travel");
        await page.getByRole("button", { name: "Show context inspector" }).first().click();
        const inspector = page.getByRole("dialog", { name: "Context inspector" });
        await expect(inspector.getByText("Technology stack", { exact: false })).toBeVisible();
        await expectNoA11yViolations(page, "inspector drawer");
        await page.keyboard.press("Escape");

        await page.getByRole("button", { name: "Search", exact: true }).click();
        await expect(page.getByRole("combobox")).toBeFocused();
    });
});

test.describe("tablet (768px)", () => {
    test.use({ viewport: { width: 768, height: 1024 } });

    test("docks the tools panel, explorer and inspector are drawers", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("region", { name: "Developer tools" })).toBeVisible();
        await expect(page.getByRole("complementary", { name: "Explorer" })).toHaveCount(0);
        await page.keyboard.press("Control+b");
        await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
        await expectNoHorizontalOverflow(page);
    });
});

test.describe("laptop (1366px)", () => {
    test.use({ viewport: { width: 1366, height: 768 } });

    test("docks every region and resizing down closes nothing it should not", async ({ page }) => {
        await page.goto("/projects/3p-travel");
        await expect(page.getByRole("complementary", { name: "Explorer" })).toBeVisible();
        await expect(page.getByRole("complementary", { name: "Context inspector" })).toBeVisible();
        await expectNoHorizontalOverflow(page);

        await page.setViewportSize({ width: 1100, height: 768 });
        await expect(page.getByRole("complementary", { name: "Context inspector" })).toHaveCount(0);
        await page.getByRole("button", { name: "Show context inspector" }).first().click();
        await expect(page.getByRole("dialog", { name: "Context inspector" })).toBeVisible();

        await page.setViewportSize({ width: 1366, height: 768 });
        await expect(page.getByRole("dialog", { name: "Context inspector" })).toBeHidden();
        await expect(page.getByRole("complementary", { name: "Context inspector" })).toBeVisible();
    });
});

test.describe("keyboard", () => {
    test.use({ viewport: { width: 1440, height: 900 } });

    test("skip link moves focus to the main content", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        await page.keyboard.press("Tab");
        const skip = page.getByRole("link", { name: "Skip to content" });
        await expect(skip).toBeFocused();
        await page.keyboard.press("Enter");
        await expect(page.locator("#main-content")).toBeFocused();
    });

    test("explorer tree is operable with arrow keys", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        const tree = page.getByRole("complementary", { name: "Explorer" }).getByRole("tree");
        await tree.getByRole("treeitem", { name: /README\.md/ }).focus();
        await page.keyboard.press("ArrowDown");
        await expect(tree.getByRole("treeitem", { name: /about\.tsx/ })).toBeFocused();
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL(/\/about$/);
    });
});
