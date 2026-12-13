import { ArrowDown, ArrowUp, ChevronsUp, Equal, Info } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

import { BOARD_COLUMNS, tickets, type Ticket, type TicketPriority } from "@/content/workflow/jira-3p";
import { Badge, Dialog } from "@/shared/components";
import { projectPath } from "@/shared/constants/routes";

const PRIORITY: Record<TicketPriority, { label: string; icon: typeof ArrowUp; className: string }> = {
    highest: { label: "Highest priority", icon: ChevronsUp, className: "text-error-text" },
    high: { label: "High priority", icon: ArrowUp, className: "text-warning" },
    medium: { label: "Medium priority", icon: Equal, className: "text-primary-text" },
    low: { label: "Low priority", icon: ArrowDown, className: "text-fg-muted" },
};

const STATUS_LABEL = Object.fromEntries(BOARD_COLUMNS.map((c) => [c.id, c.title])) as Record<Ticket["status"], string>;

export function JiraBoard() {
    const [openId, setOpenId] = useState<string | null>(null);
    const open = tickets.find((t) => t.id === openId);

    return (
        <div className="flex h-full flex-col gap-2 py-2">
            <p className="flex items-center gap-2 text-xs text-fg-secondary">
                <Info aria-hidden="true" className="size-3.5 shrink-0 text-primary-text" />
                <span>
                    <strong className="font-semibold text-fg">Demonstration board</strong> — illustrates how{" "}
                    <Link to={projectPath("3p-travel")} className="text-primary-text underline underline-offset-2">
                        3P
                    </Link>{" "}
                    work is planned. Not a live Jira integration; statuses are illustrative.
                </span>
            </p>
            <div className="flex min-h-0 flex-1 gap-3 overflow-x-auto pb-1">
                {BOARD_COLUMNS.map((column) => {
                    const items = tickets.filter((t) => t.status === column.id);
                    return (
                        <section
                            key={column.id}
                            aria-labelledby={`col-${column.id}`}
                            className="flex w-56 shrink-0 flex-col rounded-card bg-surface/60 p-2"
                        >
                            <h3
                                id={`col-${column.id}`}
                                className="mb-2 flex items-center justify-between px-1 text-2xs font-semibold tracking-wider text-fg-secondary uppercase"
                            >
                                {column.title}
                                <span className="font-mono text-fg-muted">{items.length}</span>
                            </h3>
                            <ul className="flex min-h-0 flex-col gap-2 overflow-y-auto">
                                {items.length === 0 && <li className="px-1 text-xs text-fg-muted">No tickets</li>}
                                {items.map((ticket) => {
                                    const priority = PRIORITY[ticket.priority];
                                    const Icon = priority.icon;
                                    return (
                                        <li key={ticket.id}>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setOpenId(ticket.id);
                                                }}
                                                aria-haspopup="dialog"
                                                className="flex w-full flex-col gap-2 rounded-control border border-border bg-surface p-2.5 text-left transition-base hover:border-border-strong"
                                            >
                                                <span className="text-xs text-fg">{ticket.title}</span>
                                                <span className="flex items-center justify-between gap-2">
                                                    <Badge tone="purple">{ticket.epic}</Badge>
                                                    <span className="flex items-center gap-1 font-mono text-2xs text-fg-muted">
                                                        <Icon
                                                            aria-hidden="true"
                                                            className={`size-3.5 ${priority.className}`}
                                                        />
                                                        <span className="sr-only">{priority.label}, </span>
                                                        {ticket.id}
                                                    </span>
                                                </span>
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    );
                })}
            </div>
            <Dialog
                open={open !== undefined}
                onClose={() => {
                    setOpenId(null);
                }}
                title={open ? `${open.id} · ${open.title}` : ""}
                description={open?.description}
            >
                {open && (
                    <div className="flex flex-col gap-4">
                        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                            <dt className="text-fg-muted">Status</dt>
                            <dd className="text-fg">{STATUS_LABEL[open.status]}</dd>
                            <dt className="text-fg-muted">Epic</dt>
                            <dd className="text-fg">{open.epic}</dd>
                            <dt className="text-fg-muted">Priority</dt>
                            <dd className="text-fg">{PRIORITY[open.priority].label.replace(" priority", "")}</dd>
                        </dl>
                        <div>
                            <h3 className="mb-1.5 text-xs font-semibold tracking-wider text-fg-muted uppercase">
                                Acceptance criteria
                            </h3>
                            <ul className="flex list-disc flex-col gap-1 pl-5 marker:text-fg-muted">
                                {open.acceptanceCriteria.map((c) => (
                                    <li key={c}>{c}</li>
                                ))}
                            </ul>
                        </div>
                        {open.relatedDecisions.length > 0 && (
                            <div>
                                <h3 className="mb-1.5 text-xs font-semibold tracking-wider text-fg-muted uppercase">
                                    Related technical decisions
                                </h3>
                                <ul className="flex flex-col gap-1">
                                    {open.relatedDecisions.map((d) => (
                                        <li key={d}>
                                            <Link
                                                to={`${projectPath("3p-travel")}#decisions`}
                                                className="text-primary-text hover:underline"
                                            >
                                                {d}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <p className="text-xs text-fg-muted">Demonstration data — not synchronised with Jira.</p>
                    </div>
                )}
            </Dialog>
        </div>
    );
}
