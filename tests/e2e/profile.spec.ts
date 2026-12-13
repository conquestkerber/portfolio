import { expect, test } from "@playwright/test";

test.describe("professional profile", () => {
    test("home presents identity and featured projects", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { level: 1, name: "Stefan Mladenovic" })).toBeVisible();
        const featured = page.getByRole("region", { name: "Featured Projects" });
        await expect(featured.getByRole("article")).toHaveCount(4);
        await featured.getByRole("link", { name: "3P — Plan · Pay · Places" }).click();
        await expect(page).toHaveURL(/\/projects\/3p-travel$/);
    });

    test("experience timeline leads to a detail page and back", async ({ page }) => {
        await page.goto("/experience");
        await page.getByRole("link", { name: "Mobile Developer at Tyllo" }).click();
        await expect(page.getByRole("heading", { level: 1, name: "Tyllo — Mobile Developer" })).toBeVisible();
        await expect(page.getByRole("main").getByText("Jul 2023 – Present")).toBeVisible();
        await page.getByRole("link", { name: "TenFore (Sep 2023 – Jun 2024)" }).click();
        await expect(page).toHaveURL(/\/experience\/tenfore$/);
    });

    test("contact exposes email only; resume is viewable and downloadable", async ({ page, request }) => {
        await page.goto("/contact");
        await expect(page.getByRole("link", { name: "Send an email" })).toHaveAttribute(
            "href",
            "mailto:stefanm355@gmail.com"
        );
        await expect(page.locator("body")).not.toContainText("0640439014");

        await page.getByRole("link", { name: "View resume" }).first().click();
        await expect(page).toHaveURL(/\/resume$/);
        const pdf = await request.get("/documents/stefan-mladenovic-cv.pdf");
        expect(pdf.ok()).toBe(true);
    });
});
