import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Accordion, AccordionItem } from "./Accordion";

const renderAccordion = (type: "single" | "multiple") =>
    render(
        <Accordion type={type} defaultValue={["rn"]}>
            <AccordionItem value="rn" title="React Native">
                Mobile content
            </AccordionItem>
            <AccordionItem value="rtk" title="RTK Query">
                Data content
            </AccordionItem>
        </Accordion>
    );

describe("Accordion", () => {
    it("exposes expanded state and controlled regions", () => {
        renderAccordion("multiple");
        const rn = screen.getByRole("button", { name: "React Native" });
        const rtk = screen.getByRole("button", { name: "RTK Query" });

        expect(rn).toHaveAttribute("aria-expanded", "true");
        expect(rtk).toHaveAttribute("aria-expanded", "false");
        expect(screen.getByRole("region", { name: "React Native" })).toHaveTextContent("Mobile content");
        expect(screen.queryByRole("region", { name: "RTK Query" })).not.toBeInTheDocument();
    });

    it("toggles with keyboard and keeps multiple items open", async () => {
        const user = userEvent.setup();
        renderAccordion("multiple");
        screen.getByRole("button", { name: "RTK Query" }).focus();
        await user.keyboard("{Enter}");
        expect(screen.getByRole("button", { name: "RTK Query" })).toHaveAttribute("aria-expanded", "true");
        expect(screen.getByRole("button", { name: "React Native" })).toHaveAttribute("aria-expanded", "true");
    });

    it("closes siblings in single mode", async () => {
        const user = userEvent.setup();
        renderAccordion("single");
        await user.click(screen.getByRole("button", { name: "RTK Query" }));
        expect(screen.getByRole("button", { name: "React Native" })).toHaveAttribute("aria-expanded", "false");
        expect(screen.getByRole("button", { name: "RTK Query" })).toHaveAttribute("aria-expanded", "true");
    });
});
