import { contrastRatio, parseColorTokens } from "./contrast";
import tokensCss from "./tokens.css?raw";

const tokens = parseColorTokens(tokensCss);
const color = (name: string): string => {
    const value = tokens[name];
    if (!value) throw new Error(`Missing color token --color-${name}`);
    return value;
};

const SURFACES = ["app", "workspace", "sidebar", "surface", "surface-interactive"];
const AA_NORMAL = 4.5;

describe("contrast helpers", () => {
    it("computes known reference ratios", () => {
        expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 1);
        expect(contrastRatio("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
    });
});

describe("design tokens meet WCAG 2.2 AA (4.5:1) for text", () => {
    const textTokens = ["fg", "fg-secondary", "fg-muted", "primary-text", "purple-text", "cyan-text", "error-text"];

    it.each(textTokens.flatMap((fg) => SURFACES.map((bg) => [fg, bg] as const)))("%s on %s", (fg, bg) => {
        expect(contrastRatio(color(fg), color(bg))).toBeGreaterThanOrEqual(AA_NORMAL);
    });

    it.each(["primary-strong", "purple-strong"])("on-accent text on %s (primary button gradient)", (bg) => {
        expect(contrastRatio(color("fg-on-accent"), color(bg))).toBeGreaterThanOrEqual(AA_NORMAL);
    });
});
