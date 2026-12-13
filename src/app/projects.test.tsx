import { screen, within } from "@testing-library/react";

import { renderApp } from "@/test/render";

const main = () => within(screen.getByRole("main"));
const cardTitles = () =>
    main()
        .getAllByRole("article")
        .map((a) => within(a).getByRole("heading").textContent);

describe("project catalog", () => {
    it("groups all projects: featured, professional, personal, academic", async () => {
        renderApp("/projects");
        expect(await screen.findByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();
        expect(screen.getByRole("status")).toHaveTextContent("13 projects");
        expect(
            main()
                .getAllByRole("heading", { level: 2 })
                .map((h) => h.textContent)
        ).toEqual(["Featured", "Professional projects", "Personal projects", "Academic & faculty projects"]);
        expect(within(screen.getByRole("region", { name: "Featured" })).getAllByRole("article")).toHaveLength(4);
    });

    it("filters by category and keeps the state in the URL", async () => {
        const { user, router } = renderApp("/projects");
        const academic = screen.getByRole("button", { name: /^Academic/ });
        await user.click(academic);

        expect(academic).toHaveAttribute("aria-pressed", "true");
        expect(router.state.location.search).toBe("?category=academic");
        expect(cardTitles()).toEqual(["World Around Us", "Car Insurance", "Small Hospital"]);
    });

    it("filters by technology and free text", async () => {
        const { user, router } = renderApp("/projects");
        await user.selectOptions(screen.getByRole("combobox", { name: "Filter by technology" }), "Supabase");
        expect(cardTitles()).toEqual(["3P — Plan · Pay · Places"]);
        expect(router.state.location.search).toBe("?tech=Supabase");

        await user.selectOptions(screen.getByRole("combobox", { name: "Filter by technology" }), "");
        await user.type(screen.getByRole("searchbox", { name: "Search projects" }), "match center");
        expect(cardTitles()).toEqual(["SportKlub"]);
    });

    it("restores filters and list layout from a shared link, ignoring invalid values", async () => {
        renderApp("/projects?category=personal&view=list&tech=Nonexistent");
        expect(await screen.findByRole("button", { name: "List layout" })).toHaveAttribute("aria-pressed", "true");
        expect(screen.getByRole("button", { name: /^Personal/ })).toHaveAttribute("aria-pressed", "true");
        expect(screen.getByRole("combobox", { name: "Filter by technology" })).toHaveValue("");
        expect(cardTitles()).toEqual([
            "3P — Plan · Pay · Places",
            "Jogging App",
            "Developer Workspace",
            "Technical Exercises",
        ]);
    });

    it("shows an empty state that clears filters", async () => {
        const { user } = renderApp("/projects?q=zzzz");
        expect(await screen.findByText("No projects match")).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Clear filters" }));
        expect(screen.getByRole("status")).toHaveTextContent("13 projects");
    });
});

describe("project detail", () => {
    it("renders the N1 case study with expandable sections and store links", async () => {
        const { user } = renderApp("/projects/n1");
        expect(await screen.findByRole("heading", { level: 1, name: "N1" })).toBeInTheDocument();
        const toc = within(screen.getByRole("navigation", { name: "On this page" }));
        expect(toc.getAllByRole("link").map((l) => l.textContent)).toEqual([
            "Overview",
            "Technology stack",
            "Technical case studies",
            "Links",
        ]);

        expect(screen.getByRole("button", { name: "Cumulus: one codebase, five apps" })).toHaveAttribute(
            "aria-expanded",
            "true"
        );
        await user.click(screen.getByRole("button", { name: "CI/CD pipelines" }));
        expect(screen.getByRole("region", { name: "CI/CD pipelines" })).toHaveTextContent("blue/green");
        expect(
            within(screen.getByRole("region", { name: "Links" }))
                .getAllByRole("link")
                .map((l) => l.textContent)
        ).toEqual(["App Store (opens in a new tab)", "Google Play (opens in a new tab)"]);

        expect(screen.getByText(/No proprietary code/)).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Tyllo — Mobile Developer" })).toHaveAttribute(
            "href",
            "/experience/tyllo"
        );
        expect(
            within(screen.getByRole("region", { name: "Related projects" })).getByRole("link", {
                name: "Nova",
            })
        ).toBeInTheDocument();
    });

    it("distinguishes implemented and planned work for 3P", async () => {
        renderApp("/projects/3p-travel");
        const features = within(await screen.findByRole("region", { name: "Features" }));
        expect(features.getAllByText("Implemented")).toHaveLength(3);
        expect(features.getAllByText("Planned")).toHaveLength(4);
        expect(screen.getByText("In active development, not publicly released.")).toBeInTheDocument();
        expect(screen.queryByRole("region", { name: "Links" })).not.toBeInTheDocument();
    });

    it("omits sections without content", async () => {
        renderApp("/projects/technical-exercises");
        expect(await screen.findByRole("heading", { level: 1, name: "Technical Exercises" })).toBeInTheDocument();
        expect(screen.queryByRole("region", { name: "Architecture" })).not.toBeInTheDocument();
        expect(screen.queryByRole("region", { name: "Screenshots" })).not.toBeInTheDocument();
    });

    it("links academic work back to education", async () => {
        renderApp("/projects/hospital-system");
        await screen.findByRole("heading", { level: 1, name: "Small Hospital" });
        expect(main().getByRole("link", { name: "Education" })).toHaveAttribute("href", "/education");
    });

    it("renders 404 for unknown projects", async () => {
        renderApp("/projects/unknown");
        expect(await screen.findByRole("heading", { name: "This page does not exist" })).toBeInTheDocument();
    });
});
