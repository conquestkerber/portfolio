import { explorerTree, WORKSPACE_ROOT_NAME } from "@/content/workspace/explorer-tree";
import { useActiveNode } from "@/features/workspace";
import { ancestorIds, findNodeById, type WorkspaceNode } from "@/entities/workspace-file";
import { Breadcrumbs, type BreadcrumbItem } from "@/shared/components";
import { ROUTES } from "@/shared/constants/routes";

const crumb = (node: WorkspaceNode, isLast: boolean): BreadcrumbItem =>
    node.route && !isLast ? { label: node.name, to: node.route } : { label: node.name };

export function WorkspaceBreadcrumbs() {
    const node = useActiveNode();
    if (!node) return null;

    const ancestors = ancestorIds(node.id).flatMap((id) => {
        const folder = findNodeById(explorerTree, id);
        return folder ? [crumb(folder, false)] : [];
    });

    return <Breadcrumbs items={[{ label: WORKSPACE_ROOT_NAME, to: ROUTES.home }, ...ancestors, crumb(node, true)]} />;
}
