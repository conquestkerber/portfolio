import { expect, test } from "@playwright/test";

test.describe("developer tools (desktop)", () => {
    test.skip(
        ({ isMobile }) => isMobile,
        "The tools panel and keyboard palette are desktop features; mobile access arrives in PF-046."
    );

    test("terminal commands print and navigate safely", async ({ page }) => {
        await page.goto("/");
        const input = page.getByRole("textbox", { name: "Terminal command" });
        await input.fill("whoami");
        await input.press("Enter");
        await expect(page.getByRole("log", { name: "Terminal output" })).toContainText("Frontend & Mobile Developer");

        await input.fill("project nova");
        await input.press("Enter");
        await expect(page).toHaveURL(/\/projects\/nova$/);
        await expect(page.getByRole("heading", { level: 1, name: "Nova" })).toBeVisible();
    });

    test("command palette finds and opens content", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { level: 1, name: "Stefan Mladenovic" })).toBeVisible();
        await page.keyboard.press("ControlOrMeta+k");
        const palette = page.getByRole("dialog", { name: "Command palette" });
        await expect(palette.getByRole("combobox")).toBeFocused();
        await palette.getByRole("combobox").fill("redux saga");
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL(/skill=redux-saga/);
        await expect(palette).toBeHidden();
    });

    test("jira demo ticket opens in an accessible dialog", async ({ page }) => {
        await page.goto("/");
        await page.getByRole("tab", { name: "Jira Board" }).click();
        await page.getByRole("button", { name: /PAY: group and personal expenses/ }).click();
        const dialog = page.getByRole("dialog", { name: "TPP-6 · PAY: group and personal expenses" });
        await expect(dialog).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(dialog).toBeHidden();
        await expect(page.getByRole("button", { name: /PAY: group and personal expenses/ })).toBeFocused();
    });
});
