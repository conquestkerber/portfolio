import { Bot, ShieldCheck, User } from "lucide-react";
import { useState } from "react";

import { aiUseCases } from "@/content/workflow/ai-workflow";
import { cn } from "@/shared/utils/cn";

export interface AiWorkflowProps {
    compact?: boolean;
}

export function AiWorkflow({ compact = false }: AiWorkflowProps) {
    const [activeId, setActiveId] = useState(aiUseCases[0]?.id ?? "");
    const active = aiUseCases.find((u) => u.id === activeId) ?? aiUseCases[0];

    return (
        <div className={cn("flex flex-col gap-3", compact && "h-full py-2")}>
            <p className="text-xs text-fg-secondary">
                <strong className="font-semibold text-fg">Interactive demonstration</strong> — predefined examples from
                building this portfolio, not a live AI assistant. AI proposes; the engineer decides, verifies, tests and
                owns the result.
            </p>
            <div
                className={cn(
                    "grid min-h-0 flex-1 gap-3",
                    compact ? "grid-cols-[13rem_1fr]" : "@3xl:grid-cols-[15rem_1fr]"
                )}
            >
                <div
                    role="group"
                    aria-label="AI use cases"
                    className={cn("flex gap-1.5", compact ? "flex-col overflow-y-auto" : "flex-wrap @3xl:flex-col")}
                >
                    {aiUseCases.map((useCase) => (
                        <button
                            key={useCase.id}
                            type="button"
                            aria-pressed={useCase.id === active?.id}
                            onClick={() => {
                                setActiveId(useCase.id);
                            }}
                            className={cn(
                                "rounded-control border px-3 py-1.5 text-left text-xs transition-base",
                                useCase.id === active?.id
                                    ? "border-primary bg-primary/15 text-fg"
                                    : "border-border text-fg-secondary hover:border-border-strong hover:text-fg"
                            )}
                        >
                            {useCase.title}
                        </button>
                    ))}
                </div>
                {active && (
                    <section
                        aria-label={`${active.title} example`}
                        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable region must be keyboard-focusable
                        tabIndex={0}
                        className="flex min-h-0 flex-col gap-2 overflow-y-auto text-sm"
                    >
                        <div className="flex gap-2.5">
                            <User aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-fg-secondary" />
                            <div>
                                <p className="text-2xs font-semibold tracking-wider text-fg-muted uppercase">
                                    Engineer
                                </p>
                                <p className="text-fg">{active.prompt}</p>
                            </div>
                        </div>
                        <div className="flex gap-2.5 rounded-control bg-surface p-2.5">
                            <Bot aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-purple-text" />
                            <div>
                                <p className="text-2xs font-semibold tracking-wider text-fg-muted uppercase">
                                    AI assistant (example)
                                </p>
                                <ul className="mt-1 flex list-disc flex-col gap-1 pl-4 text-fg-secondary marker:text-fg-muted">
                                    {active.response.map((r) => (
                                        <li key={r}>{r}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className="flex gap-2.5 rounded-control border border-success/40 p-2.5">
                            <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                            <div>
                                <p className="text-2xs font-semibold tracking-wider text-fg-muted uppercase">
                                    Engineering review
                                </p>
                                <ul className="mt-1 flex list-disc flex-col gap-1 pl-4 text-fg-secondary marker:text-fg-muted">
                                    {active.review.map((r) => (
                                        <li key={r}>{r}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
