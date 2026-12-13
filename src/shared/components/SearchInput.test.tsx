import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";

import { SearchInput } from "./SearchInput";

function ControlledSearch() {
    const [value, setValue] = useState("");
    return <SearchInput label="Search projects" value={value} onValueChange={setValue} shortcut="⌘K" />;
}

describe("SearchInput", () => {
    it("has an accessible label, updates and clears", async () => {
        const user = userEvent.setup();
        render(<ControlledSearch />);
        const input = screen.getByRole("searchbox", { name: "Search projects" });

        await user.type(input, "react");
        expect(input).toHaveValue("react");

        await user.click(screen.getByRole("button", { name: "Clear search" }));
        expect(input).toHaveValue("");
    });
});
