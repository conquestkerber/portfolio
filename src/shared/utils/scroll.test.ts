import { revealWithin } from "./scroll";

const rect = (left: number, right: number, top = 0, bottom = 10) =>
    ({ left, right, top, bottom, width: right - left, height: bottom - top, x: left, y: top }) as DOMRect;

describe("revealWithin", () => {
    it("scrolls only the container, by the minimal amount", () => {
        const container = document.createElement("div");
        const element = document.createElement("div");
        container.getBoundingClientRect = () => rect(0, 100);
        container.scrollLeft = 0;

        element.getBoundingClientRect = () => rect(120, 160);
        revealWithin(container, element);
        expect(container.scrollLeft).toBe(60);

        element.getBoundingClientRect = () => rect(-30, 10);
        revealWithin(container, element);
        expect(container.scrollLeft).toBe(30);

        element.getBoundingClientRect = () => rect(20, 60);
        revealWithin(container, element);
        expect(container.scrollLeft).toBe(30);
    });
});
