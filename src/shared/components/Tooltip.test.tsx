import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { IconButton } from "./IconButton";
import { Tooltip } from "./Tooltip";

describe("Tooltip", () => {
    it("shows on keyboard focus and hides with Escape", async () => {
        const user = userEvent.setup();
        render(<IconButton label="Explorer" icon={<svg />} />);

        await user.tab();
        expect(screen.getByRole("button", { name: "Explorer" })).toHaveFocus();
        expect(screen.getByRole("tooltip")).toHaveTextContent("Explorer");

        await user.keyboard("{Escape}");
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });

    it("does not duplicate the accessible name as a description", async () => {
        const user = userEvent.setup();
        render(<IconButton label="Search" icon={<svg />} />);
        await user.tab();
        expect(screen.getByRole("button", { name: "Search" })).not.toHaveAttribute("aria-describedby");
    });

    it("links extra text with aria-describedby", async () => {
        const user = userEvent.setup();
        render(
            <Tooltip label="Opens the command palette">
                <button type="button">Search</button>
            </Tooltip>
        );
        await user.tab();
        expect(screen.getByRole("button", { name: "Search" })).toHaveAccessibleDescription("Opens the command palette");
    });

    it("waits for the hover delay before showing", () => {
        vi.useFakeTimers();
        render(
            <Tooltip label="Hint" delay={300}>
                <button type="button">Target</button>
            </Tooltip>
        );
        const target = screen.getByRole("button");

        fireEvent.mouseEnter(target);
        act(() => {
            vi.advanceTimersByTime(299);
        });
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

        act(() => {
            vi.advanceTimersByTime(1);
        });
        expect(screen.getByRole("tooltip")).toHaveTextContent("Hint");

        fireEvent.mouseLeave(target);
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
        vi.useRealTimers();
    });
});
