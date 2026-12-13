import { expect, test } from "@playwright/test";

test.describe("workspace (desktop)", () => {
    test.skip(
        ({ isMobile }) => isMobile,
        "Explorer, tabs and panels are desktop regions; mobile navigation is covered in PF-046."
    );

    test("explorer opens files as tabs; closing falls back to a neighbour", async ({ page }) => {
        await page.goto("/");
        const tree = page.getByRole("tree");
        await tree.getByRole("treeitem", { name: "tyllo.md" }).click();
        await expect(page).toHaveURL(/\/experience\/tyllo$/);
        await expect(page.getByRole("heading", { level: 1, name: "Tyllo — Mobile Developer" })).toBeVisible();

        await tree.getByRole("treeitem", { name: "personal/" }).click();
        await tree.getByRole("treeitem", { name: "3p-travel.md" }).click();
        const tablist = page.getByRole("tablist", { name: "Open editors" });
        await expect(tablist.getByRole("tab")).toHaveText([
            "README.md",
            "experience/tyllo.md",
            "projects/3p-travel.md",
        ]);

        await page.getByRole("tab", { name: "projects/3p-travel.md" }).press("Delete");
        await expect(page).toHaveURL(/\/experience\/tyllo$/);
        await expect(page.getByRole("tab", { name: "experience/tyllo.md" })).toBeFocused();
    });

    test("browser back/forward and refresh keep tabs and route in sync", async ({ page }) => {
        await page.goto("/");
        await page.getByRole("tree").getByRole("treeitem", { name: "workflow.md" }).click();
        await page.getByRole("link", { name: "Education" }).click();
        await expect(page.getByRole("tab", { name: "education.json" })).toHaveAttribute("aria-selected", "true");

        await page.goBack();
        await expect(page.getByRole("tab", { name: "workflow.md" })).toHaveAttribute("aria-selected", "true");
        await page.goForward();
        await expect(page.getByRole("tab", { name: "education.json" })).toHaveAttribute("aria-selected", "true");

        await page.reload();
        await expect(page.getByRole("tablist", { name: "Open editors" }).getByRole("tab")).toHaveText([
            "README.md",
            "workflow.md",
            "education.json",
        ]);
    });

    test("deep links load directly with the file revealed in the explorer", async ({ page }) => {
        await page.goto("/projects/hospital-system");
        await expect(page.getByRole("heading", { level: 1, name: "Small Hospital" })).toBeVisible();
        await expect(page.getByRole("treeitem", { name: "hospital-system.md" })).toHaveAttribute(
            "aria-current",
            "page"
        );
        await expect(page).toHaveTitle("Small Hospital — Stefan Mladenovic");
    });

    test("panels collapse and restore without blocking content", async ({ page }) => {
        await page.goto("/");
        const panel = page.getByRole("region", { name: "Developer tools" });
        await expect(panel).toBeVisible();

        await page.keyboard.press("Control+Backquote");
        await expect(panel).toBeHidden();
        await page.getByRole("button", { name: "Show developer tools panel" }).click();
        await expect(panel).toBeVisible();

        await page.getByRole("button", { name: "Explorer" }).click();
        await expect(page.getByRole("tree")).toBeHidden();
        await page.keyboard.press("Control+b");
        await expect(page.getByRole("tree")).toBeVisible();

        await expect(page.getByRole("main")).toBeVisible();
    });
});

test.describe("workspace (all viewports)", () => {
    test("main navigation reaches every section (top bar on desktop, menu drawer on mobile)", async ({ page }) => {
        await page.goto("/");
        const menuButton = page.getByRole("button", { name: "Open menu" });
        const mainNav = async () => {
            if (await menuButton.isVisible()) {
                await menuButton.click();
                return page.getByRole("dialog", { name: "Menu" }).getByRole("navigation", { name: "Main" });
            }
            return page.getByRole("navigation", { name: "Main" });
        };
        for (const [label, path] of [
            ["Projects", "/projects"],
            ["Experience", "/experience"],
            ["Skills", "/skills"],
            ["Workflow", "/workflow"],
            ["Education", "/education"],
            ["Contact", "/contact"],
            ["Home", "/"],
        ] as const) {
            await (await mainNav()).getByRole("link", { name: label, exact: true }).click();
            await expect(page).toHaveURL(new RegExp(`${path}$`));
            const nav = await mainNav();
            await expect(nav.getByRole("link", { name: label, exact: true })).toHaveAttribute("aria-current", "page");
            if (await menuButton.isVisible()) await page.keyboard.press("Escape");
        }
    });
});
