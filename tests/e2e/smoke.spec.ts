import { expect, test } from "@playwright/test";

test.describe("smoke", () => {
    test("landing page loads without console errors", async ({ page }) => {
        const errors: string[] = [];
        page.on("console", (msg) => {
            if (msg.type() === "error") errors.push(msg.text());
        });
        page.on("pageerror", (err) => errors.push(err.message));

        await page.goto("/");

        await expect(page).toHaveTitle(/Stefan Mladenovic/);
        await expect(page.getByRole("heading", { level: 1, name: "Stefan Mladenovic" })).toBeVisible();
        expect(errors).toEqual([]);
    });

    test("unknown routes render the in-app 404 page on direct load", async ({ page }) => {
        await page.goto("/this/route/does/not/exist");
        await expect(page.getByRole("heading", { name: "This page does not exist" })).toBeVisible();
    });

    test("CV document is served", async ({ request }) => {
        const response = await request.get("/documents/stefan-mladenovic-cv.pdf");
        expect(response.ok()).toBe(true);
        expect(response.headers()["content-type"]).toContain("pdf");
    });

    test("page has no horizontal overflow", async ({ page }) => {
        await page.goto("/");
        const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth > document.documentElement.clientWidth
        );
        expect(overflow).toBe(false);
    });
});
