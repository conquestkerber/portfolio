import { Layers, X } from "lucide-react";

import { useWorkspaceStore } from "@/features/workspace";
import { EmptyState, IconButton } from "@/shared/components";
import { useBreakpoint } from "@/shared/hooks/use-breakpoint";

import {
    CoreTechnologiesView,
    ExperienceView,
    FileView,
    ProjectView,
    SkillFileView,
    SkillView,
} from "./InspectorViews";
import { useInspectorContext } from "./use-inspector-context";

export function ContextInspector() {
    const docked = useBreakpoint("xl");
    const open = useWorkspaceStore((s) => s.inspectorOpen);
    const setOpen = useWorkspaceStore((s) => s.setInspectorOpen);

    if (!open || !docked) return null;

    return (
        <aside
            aria-labelledby="context-inspector-title"
            className="flex w-inspector shrink-0 flex-col overflow-hidden border-l border-border bg-sidebar"
        >
            <div className="flex h-tabbar shrink-0 items-center justify-between border-b border-border pr-2 pl-4">
                <h2
                    id="context-inspector-title"
                    className="flex items-center gap-2 text-2xs font-semibold tracking-wider text-fg-secondary uppercase"
                >
                    <Layers aria-hidden="true" className="size-4" /> Context inspector
                </h2>
                <IconButton
                    label="Hide context inspector"
                    icon={<X />}
                    size="sm"
                    tooltipPlacement="left"
                    onClick={() => {
                        setOpen(false);
                    }}
                />
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-4" aria-live="polite">
                <InspectorContent />
            </div>
        </aside>
    );
}

export function InspectorContent() {
    const context = useInspectorContext();
    return (
        <>
            {context.kind === "skill" && <SkillView skillId={context.skill.id} />}
            {context.kind === "project" && <ProjectView project={context.project} />}
            {context.kind === "experience" && <ExperienceView item={context.item} />}
            {context.kind === "core" && <CoreTechnologiesView />}
            {context.kind === "skill-file" && <SkillFileView category={context.category} />}
            {context.kind === "file" && <FileView node={context.node} />}
            {context.kind === "none" && (
                <EmptyState title="Nothing selected" description="Open a file to see its context." />
            )}
        </>
    );
}
