export type TicketStatus = "backlog" | "todo" | "in-progress" | "review" | "done";
export type TicketPriority = "highest" | "high" | "medium" | "low";

export interface Ticket {
    id: string;
    title: string;
    description: string;
    epic: string;
    status: TicketStatus;
    priority: TicketPriority;
    acceptanceCriteria: string[];
    relatedDecisions: string[];
}

export const BOARD_COLUMNS: { id: TicketStatus; title: string }[] = [
    { id: "backlog", title: "Backlog" },
    { id: "todo", title: "To Do" },
    { id: "in-progress", title: "In Progress" },
    { id: "review", title: "Code Review" },
    { id: "done", title: "Done" },
];

export const tickets: Ticket[] = [
    {
        id: "TPP-1",
        title: "Offline-first data layer spike",
        description: "Proof of concept with PowerSync (local SQLite) and Supabase, documented as an ADR.",
        epic: "Foundation",
        status: "done",
        priority: "highest",
        acceptanceCriteria: ["Writes work without a connection", "Queued changes sync on reconnect", "ADR written"],
        relatedDecisions: ["Offline-first with PowerSync"],
    },
    {
        id: "TPP-2",
        title: "Design system foundation",
        description: "Theme tokens and reusable UI components shared by all features.",
        epic: "Foundation",
        status: "done",
        priority: "high",
        acceptanceCriteria: ["Tokens for color, spacing and typography", "Base components used by every screen"],
        relatedDecisions: [],
    },
    {
        id: "TPP-3",
        title: "Trip management",
        description: "Create, edit, archive, restore and soft delete trips.",
        epic: "Trips",
        status: "done",
        priority: "highest",
        acceptanceCriteria: ["All actions work offline", "Archived trips can be restored", "Soft delete only"],
        relatedDecisions: ["Offline-first with PowerSync"],
    },
    {
        id: "TPP-4",
        title: "Owner / member permissions",
        description: "Role-based permissions enforced in Supabase RLS and triggers, the local repository and the UI.",
        epic: "Trips",
        status: "done",
        priority: "high",
        acceptanceCriteria: ["Members cannot edit or delete trips", "Rules enforced on the server as well"],
        relatedDecisions: ["Permissions in three layers"],
    },
    {
        id: "TPP-5",
        title: "Sync error handling",
        description: "Classify failed uploads and show rejected offline changes to the user.",
        epic: "Sync",
        status: "review",
        priority: "high",
        acceptanceCriteria: [
            "Transient errors are retried, permanent ones are stored",
            "Rejected changes are visible to the user",
            "Sign-out is blocked while unsynced data exists",
        ],
        relatedDecisions: ["Offline-first with PowerSync"],
    },
    {
        id: "TPP-6",
        title: "PAY: group and personal expenses",
        description: "Record expenses per trip, shared between members or personal.",
        epic: "PAY",
        status: "in-progress",
        priority: "highest",
        acceptanceCriteria: ["Expense with payer and participants", "Works offline"],
        relatedDecisions: ["Offline-first with PowerSync"],
    },
    {
        id: "TPP-7",
        title: "PAY: automatic debt calculation",
        description: "Show who owes whom with the minimal number of transfers.",
        epic: "PAY",
        status: "todo",
        priority: "high",
        acceptanceCriteria: ["Balances per member", "Settle-up suggestions"],
        relatedDecisions: [],
    },
    {
        id: "TPP-8",
        title: "Join a trip via invite link or QR code",
        description: "Invite members without typing an email address.",
        epic: "Trips",
        status: "todo",
        priority: "medium",
        acceptanceCriteria: ["Invite link opens the app", "QR code contains the same invite"],
        relatedDecisions: ["Permissions in three layers"],
    },
    {
        id: "TPP-9",
        title: "PLACES map",
        description: "Save places for a trip and see them on a map.",
        epic: "PLACES",
        status: "backlog",
        priority: "medium",
        acceptanceCriteria: ["Add a place from search", "Places shown on a map"],
        relatedDecisions: [],
    },
    {
        id: "TPP-10",
        title: "Trip dashboard",
        description: "One screen with the trip plan, expenses and places.",
        epic: "Trips",
        status: "backlog",
        priority: "low",
        acceptanceCriteria: ["Summary of plan, balance and places"],
        relatedDecisions: [],
    },
];
