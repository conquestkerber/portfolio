import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Button } from "./Button";
import { buttonClasses } from "./button-classes";

describe("Button", () => {
    it("defaults to type=button so it never submits forms by accident", () => {
        render(<Button>Save</Button>);
        expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute("type", "button");
    });

    it("calls onClick and respects disabled", async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        const { rerender } = render(<Button onClick={onClick}>Go</Button>);
        await user.click(screen.getByRole("button"));
        expect(onClick).toHaveBeenCalledTimes(1);

        rerender(
            <Button onClick={onClick} disabled>
                Go
            </Button>
        );
        await user.click(screen.getByRole("button"));
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("exposes the same styles for links via buttonClasses", () => {
        expect(buttonClasses({ variant: "primary" })).toContain("from-primary-strong");
        expect(buttonClasses({ variant: "secondary", size: "sm" })).toContain("h-8");
    });
});
