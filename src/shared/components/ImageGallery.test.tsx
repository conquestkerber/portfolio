import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { ImageGallery } from "./ImageGallery";

const images = [
    { src: "/a.png", alt: "Trip list", caption: "Trips" },
    { src: "/b.png", alt: "Expense split", caption: "Expenses" },
];

describe("ImageGallery", () => {
    it("renders nothing without images", () => {
        const { container } = render(<ImageGallery images={[]} label="Screenshots" />);
        expect(container).toBeEmptyDOMElement();
    });

    it("opens a viewer and navigates with buttons and arrow keys", async () => {
        const user = userEvent.setup();
        render(<ImageGallery images={images} label="3P screenshots" />);

        await user.click(screen.getByRole("button", { name: "Open image 1 of 2: Trip list" }));
        expect(screen.getByRole("dialog", { name: "Trips" })).toBeInTheDocument();
        expect(screen.getByRole("img", { name: "Trip list" })).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: /Next/ }));
        expect(screen.getByRole("img", { name: "Expense split" })).toBeInTheDocument();
        expect(screen.getByText("2 / 2")).toBeInTheDocument();

        await user.keyboard("{ArrowRight}");
        expect(screen.getByRole("img", { name: "Trip list" })).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Close dialog" }));
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
});
