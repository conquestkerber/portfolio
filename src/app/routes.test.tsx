import { matchRoutes } from "react-router";

import { routes } from "@/app/router/routes";
import { explorerTree } from "@/content/workspace/explorer-tree";
import { flattenTree } from "@/entities/workspace-file";

describe("route table", () => {
    it("has a dedicated (non-catch-all) route for every workspace file and folder", () => {
        flattenTree(explorerTree).forEach(({ node }) => {
            if (!node.route) return;
            const matches = matchRoutes(routes, node.route) ?? [];
            expect(matches.at(-1)?.route.path, node.route).not.toBe("*");
        });
    });
});
