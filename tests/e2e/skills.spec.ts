import { expect, test } from "@playwright/test";

test.describe("skills and context inspector", () => {
    test("skill → evidence → project, on every viewport", async ({ page }) => {
        await page.goto("/skills");
        await page.getByRole("button", { name: /^React Query/ }).click();
        await expect(page).toHaveURL(/skill=react-query/);
        const details = page.getByRole("link", { name: "TenFore Back-office" }).filter({ visible: true }).first();
        await details.click();
        await expect(page.getByRole("heading", { level: 1, name: "TenFore Back-office" })).toBeVisible();
    });

    test.describe("desktop inspector", () => {
        test.skip(({ isMobile }) => isMobile, "The inspector is a wide-screen region; mobile uses inline details.");
        test.use({ viewport: { width: 1440, height: 900 } });

        test("follows the current page and cross-links", async ({ page }) => {
            await page.goto("/");
            const inspector = page.getByRole("complementary", { name: "Context inspector" });
            await expect(inspector.getByRole("button", { name: "React Native" })).toHaveAttribute(
                "aria-expanded",
                "true"
            );

            await page.goto("/experience/tyllo");
            await inspector.getByRole("link", { name: "Fastlane" }).click();
            await expect(page).toHaveURL(/\/skills\?skill=fastlane$/);
            await expect(inspector.getByRole("heading", { name: "Fastlane" })).toBeVisible();
        });
    });
});
