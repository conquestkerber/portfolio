import { screen, within } from "@testing-library/react";

import { renderApp } from "@/test/render";

describe("README.md (home)", () => {
    it("shows identity, focus areas and the featured projects", async () => {
        renderApp("/");
        expect(await screen.findByRole("heading", { level: 1, name: "Stefan Mladenovic" })).toBeInTheDocument();
        expect(screen.getByText("Frontend & Mobile Developer")).toBeInTheDocument();
        expect(screen.getByText(/Building scalable web/)).toBeInTheDocument();
        ["Mobile Development", "Web Development", "Quality & Delivery"].forEach((name) => {
            expect(screen.getByRole("heading", { level: 3, name })).toBeInTheDocument();
        });

        const featured = within(screen.getByRole("region", { name: "Featured Projects" }));
        const cards = featured.getAllByRole("link").filter((l) => l.getAttribute("href") !== "/projects");
        expect(cards.map((l) => [l.textContent, l.getAttribute("href")])).toEqual([
            ["Cumulus — N1, Nova, SportKlub", "/projects/n1"],
            ["Forbes Adria", "/projects/forbes-adria"],
            ["TenFore — Fintech Back-office", "/projects/tenfore-back-office"],
            ["3P — Plan · Pay · Places", "/projects/3p-travel"],
        ]);
        expect(featured.getByText(/Personal product/)).toHaveTextContent("In Development");
        expect(screen.getByRole("link", { name: /View Projects/ })).toHaveAttribute("href", "/projects");
    });
});

describe("about.tsx", () => {
    it("renders every section with an in-page index", async () => {
        renderApp("/about");
        expect(await screen.findByRole("heading", { level: 1, name: "About Me" })).toBeInTheDocument();
        const index = screen.getByRole("navigation", { name: "On this page" });
        expect(within(index).getAllByRole("link")).toHaveLength(6);
        expect(screen.getByRole("heading", { level: 2, name: "Mobile development" })).toBeInTheDocument();
    });
});

describe("experience", () => {
    it("lists engagements newest first and marks the overlap", async () => {
        renderApp("/experience");
        await screen.findByRole("heading", { level: 1, name: "Professional Experience" });
        const titles = within(screen.getByRole("main"))
            .getAllByRole("heading", { level: 2 })
            .map((h) => h.textContent);
        expect(titles).toEqual([
            "Frontend Developer at TenFore",
            "Mobile Developer at Tyllo",
            "Frontend Developer at ART OF DEV",
        ]);
        expect(screen.getByText("Concurrent with Tyllo")).toBeInTheDocument();
        expect(screen.getByText("Concurrent with TenFore")).toBeInTheDocument();
        expect(screen.getByText("Current")).toBeInTheDocument();
    });

    it("shows a detail page with highlights, store links and related projects", async () => {
        const { user, router } = renderApp("/experience/tyllo");
        expect(await screen.findByRole("heading", { level: 1, name: "Tyllo — Mobile Developer" })).toBeInTheDocument();
        expect(within(screen.getByRole("main")).getByText(/Jul 2023 – Present/)).toBeInTheDocument();
        expect(screen.getByRole("region", { name: "Cumulus (N1, Nova, SportKlub)" })).toHaveTextContent(
            "five branded news and sports apps"
        );
        expect(
            within(screen.getByRole("region", { name: "Live apps" }))
                .getAllByRole("link")
                .map((l) => l.getAttribute("href"))
        ).toEqual([
            "https://apps.apple.com/us/developer/united-media/id1500012230",
            "https://play.google.com/store/apps/developer?id=United+Media+Sarl&hl=sr",
        ]);
        expect(screen.getByRole("link", { name: /TenFore \(Sep 2023 – Jun 2024\)/ })).toHaveAttribute(
            "href",
            "/experience/tenfore"
        );

        const related = within(screen.getByRole("region", { name: "Related projects" }));
        expect(related.getAllByRole("link").map((l) => l.getAttribute("href"))).toEqual([
            "/projects/n1",
            "/projects/nova",
            "/projects/sportklub",
            "/projects/forbes-adria",
        ]);

        await user.click(screen.getByRole("link", { name: "All experience" }));
        expect(router.state.location.pathname).toBe("/experience");
    });

    it("shows employment type and hides sections without content", async () => {
        renderApp("/experience/art-of-dev");
        expect(
            await screen.findByRole("heading", { level: 1, name: "ART OF DEV — Frontend Developer" })
        ).toBeInTheDocument();
        expect(screen.getByText(/· Intern/)).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /ies\.rs/ })).toHaveAttribute("href", "https://ies.rs/sr/pocetna/");
        expect(screen.queryByRole("region", { name: "Highlights" })).not.toBeInTheDocument();
    });

    it("renders 404 for unknown experience ids", async () => {
        renderApp("/experience/unknown-company");
        expect(await screen.findByRole("heading", { name: "This page does not exist" })).toBeInTheDocument();
    });
});

describe("education, languages, contact, resume", () => {
    it("lists education with linked faculty projects", async () => {
        renderApp("/education");
        expect(
            await screen.findByRole("heading", {
                level: 2,
                name: "University of Niš – Faculty of Electronic Engineering, Graduated",
            })
        ).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Small Hospital" })).toHaveAttribute(
            "href",
            "/projects/hospital-system"
        );
        expect(screen.getByText("Serbian — Native · English — Professional working proficiency")).toBeInTheDocument();
    });

    it("shows languages without CEFR levels", async () => {
        renderApp("/languages");
        expect(await screen.findByRole("heading", { level: 2, name: "Serbian" })).toBeInTheDocument();
        expect(screen.getByText("Professional working proficiency")).toBeInTheDocument();
    });

    it("offers email contact only and copies the address", async () => {
        const { user } = renderApp("/contact"); // user-event provides a clipboard stub

        expect(await screen.findByRole("link", { name: "Send an email" })).toHaveAttribute(
            "href",
            "mailto:stefanm355@gmail.com"
        );
        expect(document.body.textContent).not.toMatch(/064|0640439014/);

        await user.click(screen.getByRole("button", { name: "Copy address" }));
        await expect(navigator.clipboard.readText()).resolves.toBe("stefanm355@gmail.com");
        expect(screen.getByRole("status")).toHaveTextContent("Email address copied.");
    });

    it("embeds the resume with download and new-tab fallbacks", async () => {
        renderApp("/resume");
        expect(await screen.findByRole("heading", { level: 1, name: "Resume" })).toBeInTheDocument();
        expect(screen.getByLabelText("Resume of Stefan Mladenovic (PDF)")).toHaveAttribute(
            "data",
            "/documents/stefan-mladenovic-cv.pdf"
        );
        expect(screen.getByRole("link", { name: "Open in new tab" })).toHaveAttribute("target", "_blank");
    });
});
