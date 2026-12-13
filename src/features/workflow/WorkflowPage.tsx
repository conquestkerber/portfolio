import { SquareKanban, Terminal as TerminalIcon } from "lucide-react";

import { workflowSteps, workflowTools } from "@/content/workflow/process";
import { AiWorkflow } from "@/features/ai-workflow";
import { useWorkspaceStore } from "@/features/workspace";
import { Badge, Button, Card, PageHeader } from "@/shared/components";

export function WorkflowPage() {
    const showPanelTab = useWorkspaceStore((s) => s.revealPanelTab);

    return (
        <div className="flex max-w-5xl flex-col gap-10 pb-8">
            <PageHeader
                file="workflow.md"
                title="Development Workflow"
                description="How I take work from a ticket to a tested, documented change — the same process used to build this portfolio."
            />

            <section aria-labelledby="process-title">
                <h2 id="process-title" className="mb-4 text-xl font-semibold">
                    Process
                </h2>
                <ol className="grid gap-3 @2xl:grid-cols-2 @5xl:grid-cols-3">
                    {workflowSteps.map((step, index) => (
                        <li key={step.id}>
                            <Card padding="sm" className="h-full">
                                <p className="font-mono text-xs text-fg-muted">{String(index + 1).padStart(2, "0")}</p>
                                <h3 className="mt-1 font-semibold text-fg">{step.title}</h3>
                                <p className="mt-1 text-sm text-fg-secondary">{step.text}</p>
                            </Card>
                        </li>
                    ))}
                </ol>
            </section>

            <section aria-labelledby="tools-title">
                <h2 id="tools-title" className="mb-3 text-xl font-semibold">
                    Tools
                </h2>
                <ul className="flex flex-wrap gap-2">
                    {workflowTools.map((tool) => (
                        <li key={tool}>
                            <Badge>{tool}</Badge>
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="ai-title">
                <h2 id="ai-title" className="mb-3 text-xl font-semibold">
                    AI-assisted development
                </h2>
                <AiWorkflow />
            </section>

            <section aria-labelledby="tools-panel-title" className="flex flex-col gap-3">
                <h2 id="tools-panel-title" className="text-xl font-semibold">
                    Try the developer tools
                </h2>
                <div className="flex flex-wrap gap-3">
                    <Button
                        variant="secondary"
                        onClick={() => {
                            showPanelTab("jira");
                        }}
                    >
                        <SquareKanban /> Open the 3P board (demo)
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={() => {
                            showPanelTab("terminal");
                        }}
                    >
                        <TerminalIcon /> Open the terminal
                    </Button>
                </div>
                <p className="text-xs text-fg-muted">
                    The developer tools panel is available on tablet and desktop screens.
                </p>
            </section>
        </div>
    );
}
