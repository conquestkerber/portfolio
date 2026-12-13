import { expect, test } from "@playwright/test";

test.describe("project showcase", () => {
    test("filters are shareable and lead to a case study", async ({ page }) => {
        await page.goto("/projects");
        await page.getByRole("button", { name: /^Professional/ }).click();
        await expect(page).toHaveURL(/category=professional/);
        await page.getByRole("combobox", { name: "Filter by technology" }).selectOption("Huawei (HMS / AppGallery)");
        await expect(page).toHaveURL(/tech=Huawei/);

        await page.reload();
        await expect(page.getByRole("button", { name: /^Professional/ })).toHaveAttribute("aria-pressed", "true");
        await expect(page.getByRole("main").getByRole("article")).toHaveCount(4);

        await page.getByRole("link", { name: "SportKlub" }).click();
        await expect(page.getByRole("heading", { level: 1, name: "SportKlub" })).toBeVisible();
        await page.getByRole("button", { name: "Real-time content features" }).click();
        await expect(page.getByRole("region", { name: "Real-time content features" })).toContainText("Match center");
    });

    test("every project has a working shareable URL", async ({ page }) => {
        for (const id of [
            "n1",
            "nova",
            "sportklub",
            "forbes-adria",
            "3p-travel",
            "tenfore-back-office",
            "ies-archive",
            "jogging-app",
            "developer-portfolio",
            "technical-exercises",
            "world-around-us",
            "car-insurance",
            "hospital-system",
        ]) {
            await page.goto(`/projects/${id}`);
            await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
            await expect(page.getByRole("heading", { name: "This page does not exist" })).toHaveCount(0);
        }
    });
});
