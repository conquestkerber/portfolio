import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Dialog } from "./Dialog";

describe("Dialog", () => {
    it("is hidden when closed and labelled when open", () => {
        const { rerender } = render(<Dialog open={false} onClose={vi.fn()} title="Ticket PF-015" />);
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

        rerender(<Dialog open onClose={vi.fn()} title="Ticket PF-015" description="File explorer" />);
        const dialog = screen.getByRole("dialog", { name: "Ticket PF-015" });
        expect(dialog).toHaveAccessibleDescription("File explorer");
    });

    it("requests close from the close button, Escape (cancel) and backdrop", async () => {
        const user = userEvent.setup();
        const onClose = vi.fn();
        render(<Dialog open onClose={onClose} title="Details" />);
        const dialog = screen.getByRole("dialog");

        await user.click(screen.getByRole("button", { name: "Close dialog" }));
        fireEvent(dialog, new Event("cancel", { cancelable: true }));
        fireEvent.click(dialog);

        expect(onClose).toHaveBeenCalledTimes(3);
    });
});
