import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";

import { installMatchMedia, resetViewport } from "./viewport";

installMatchMedia();

if (typeof HTMLDialogElement !== "undefined" && !("showModal" in HTMLDialogElement.prototype)) {
    Object.defineProperties(HTMLDialogElement.prototype, {
        showModal: {
            value(this: HTMLDialogElement) {
                this.setAttribute("open", "");
            },
        },
        show: {
            value(this: HTMLDialogElement) {
                this.setAttribute("open", "");
            },
        },
        close: {
            value(this: HTMLDialogElement) {
                this.removeAttribute("open");
                this.dispatchEvent(new Event("close"));
            },
        },
    });
}

if (!("scrollIntoView" in Element.prototype)) {
    Object.defineProperty(Element.prototype, "scrollIntoView", { value: () => undefined, writable: true });
}

afterEach(() => {
    cleanup();
    resetViewport();
});
