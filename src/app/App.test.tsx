import { screen } from "@testing-library/react";

import { renderApp } from "@/test/render";

describe("application shell", () => {
    it("renders the landing page with the developer identity", () => {
        renderApp("/");

        expect(screen.getByRole("heading", { level: 1, name: "Stefan Mladenovic" })).toBeInTheDocument();
        expect(screen.getByText("Frontend & Mobile Developer")).toBeInTheDocument();
        expect(screen.getByRole("main")).toBeInTheDocument();
    });

    it("exposes CV download links pointing to the bundled document", () => {
        renderApp("/");

        const links = screen.getAllByRole("link", { name: "Download CV" });
        expect(links.length).toBeGreaterThanOrEqual(2);
        links.forEach((link) => {
            expect(link).toHaveAttribute("href", "/documents/stefan-mladenovic-cv.pdf");
            expect(link).toHaveAttribute("download");
        });
    });

    it("shows a not-found page for unknown routes and links back home", async () => {
        const { user } = renderApp("/does-not-exist");

        expect(screen.getByRole("heading", { name: "This page does not exist" })).toBeInTheDocument();

        await user.click(screen.getByRole("link", { name: "Back to README.md" }));
        expect(screen.getByRole("heading", { level: 1, name: "Stefan Mladenovic" })).toBeInTheDocument();
    });
});
