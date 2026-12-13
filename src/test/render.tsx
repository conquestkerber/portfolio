import { render, type RenderResult } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";

import { routes } from "@/app/router/routes";
import { useTerminalStore } from "@/features/terminal";
import { resetWorkspaceStore } from "@/features/workspace";

export type TestRouter = ReturnType<typeof createMemoryRouter>;

export function renderApp(initialPath = "/"): RenderResult & { user: UserEvent; router: TestRouter } {
    window.localStorage.clear();
    resetWorkspaceStore();
    useTerminalStore.getState().reset();
    const router = createMemoryRouter(routes, { initialEntries: [initialPath] });
    return { user: userEvent.setup(), router, ...render(<RouterProvider router={router} />) };
}
