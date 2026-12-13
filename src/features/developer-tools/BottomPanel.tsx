import { ChevronDown, GitBranch, SquareKanban, Sparkles, Terminal as TerminalIcon } from "lucide-react";
import {
    useEffect,
    useRef,
    useState,
    type KeyboardEvent,
    type PointerEvent as ReactPointerEvent,
    type ReactNode,
} from "react";

import { clampPanelHeight, PANEL_MIN_HEIGHT, useWorkspaceStore, type PanelTabId } from "@/features/workspace";
import { AiWorkflow } from "@/features/ai-workflow";
import { JiraBoard } from "@/features/jira-board";
import { SourceControl } from "@/features/source-control";
import { Terminal } from "@/features/terminal";
import { IconButton, PanelTab } from "@/shared/components";
import { useBreakpoint } from "@/shared/hooks/use-breakpoint";
import { revealWithin } from "@/shared/utils/scroll";

interface PanelDefinition {
    id: PanelTabId;
    label: string;
    icon: ReactNode;
    render: () => ReactNode;
}

const PANELS: PanelDefinition[] = [
    {
        id: "terminal",
        label: "Terminal",
        icon: <TerminalIcon />,
        render: () => <Terminal />,
    },
    {
        id: "jira",
        label: "Jira Board",
        icon: <SquareKanban />,
        render: () => <JiraBoard />,
    },
    {
        id: "ai-workflow",
        label: "AI Workflow",
        icon: <Sparkles />,
        render: () => <AiWorkflow compact />,
    },
    {
        id: "source-control",
        label: "Source Control",
        icon: <GitBranch />,
        render: () => <SourceControl />,
    },
];

const panelDomId = (id: PanelTabId) => `panel-tab-${id}`;
const KEYBOARD_STEP = 24;

export function BottomPanel() {
    const docked = useBreakpoint("md");
    const open = useWorkspaceStore((s) => s.panelOpen);
    const setOpen = useWorkspaceStore((s) => s.setPanelOpen);
    const storedHeight = useWorkspaceStore((s) => s.panelHeight);
    const setHeight = useWorkspaceStore((s) => s.setPanelHeight);
    const [viewportHeight, setViewportHeight] = useState(() => window.innerHeight);

    useEffect(() => {
        const onResize = () => {
            setViewportHeight(window.innerHeight);
        };
        window.addEventListener("resize", onResize);
        return () => {
            window.removeEventListener("resize", onResize);
        };
    }, []);

    if (!open || !docked) return null;

    const height = clampPanelHeight(storedHeight, viewportHeight);
    const maxHeight = clampPanelHeight(Number.POSITIVE_INFINITY, viewportHeight);

    const startResize = (event: ReactPointerEvent<HTMLDivElement>) => {
        event.preventDefault();
        const startY = event.clientY;
        const startHeight = height;
        const onMove = (e: PointerEvent) => {
            setHeight(clampPanelHeight(startHeight + (startY - e.clientY), window.innerHeight));
        };
        const onUp = () => {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
    };

    const onResizeKey = (event: KeyboardEvent<HTMLDivElement>) => {
        const next =
            event.key === "ArrowUp"
                ? height + KEYBOARD_STEP
                : event.key === "ArrowDown"
                  ? height - KEYBOARD_STEP
                  : event.key === "Home"
                    ? PANEL_MIN_HEIGHT
                    : event.key === "End"
                      ? maxHeight
                      : null;
        if (next === null) return;
        event.preventDefault();
        setHeight(clampPanelHeight(next, viewportHeight));
    };

    return (
        <section
            aria-label="Developer tools"
            className="relative flex shrink-0 flex-col border-t border-border bg-sidebar"
            style={{ height }}
        >
            {/* eslint-disable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex */}
            <div
                role="separator"
                aria-orientation="horizontal"
                aria-label="Resize developer tools panel"
                aria-valuemin={PANEL_MIN_HEIGHT}
                aria-valuemax={maxHeight}
                aria-valuenow={height}
                tabIndex={0}
                onPointerDown={startResize}
                onKeyDown={onResizeKey}
                className="absolute inset-x-0 -top-1 z-10 h-2 cursor-row-resize transition-base hover:bg-primary/40 focus-visible:bg-primary/60 focus-visible:outline-none"
            />
            <DeveloperTools
                trailing={
                    <IconButton
                        label="Hide panel"
                        icon={<ChevronDown />}
                        size="sm"
                        tooltipPlacement="left"
                        onClick={() => {
                            setOpen(false);
                        }}
                    />
                }
            />
        </section>
    );
}

interface DeveloperToolsProps {
    trailing?: ReactNode;
}

export function DeveloperTools({ trailing }: DeveloperToolsProps) {
    const active = useWorkspaceStore((s) => s.panelTab);
    const showPanelTab = useWorkspaceStore((s) => s.revealPanelTab);
    const panel = PANELS.find((p) => p.id === active) ?? PANELS[0];

    const tablistRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tab = document.getElementById(panelDomId(active));
        if (tab && tablistRef.current) revealWithin(tablistRef.current, tab);
    }, [active]);

    const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const index = PANELS.findIndex((p) => p.id === active);
        const next = PANELS[(index + (event.key === "ArrowRight" ? 1 : -1) + PANELS.length) % PANELS.length];
        if (!next) return;
        showPanelTab(next.id);
        document.getElementById(panelDomId(next.id))?.focus();
    };

    return (
        <div className="flex h-full min-h-0 flex-col">
            <div className="flex h-9 shrink-0 items-stretch justify-between pr-2">
                {/* eslint-disable-next-line jsx-a11y/interactive-supports-focus -- arrow keys bubble from the roving-tabindex tabs */}
                <div
                    ref={tablistRef}
                    role="tablist"
                    aria-label="Developer tools"
                    onKeyDown={onTabKey}
                    className="flex min-w-0 items-stretch overflow-x-auto px-2"
                >
                    {PANELS.map((p) => (
                        <PanelTab
                            key={p.id}
                            id={panelDomId(p.id)}
                            label={p.label}
                            icon={p.icon}
                            controls="developer-tools-content"
                            active={p.id === active}
                            onSelect={() => {
                                showPanelTab(p.id);
                            }}
                        />
                    ))}
                </div>
                {trailing && <div className="flex items-center">{trailing}</div>}
            </div>
            {panel && (
                <div
                    id="developer-tools-content"
                    role="tabpanel"
                    aria-labelledby={panelDomId(panel.id)}
                    tabIndex={0}
                    className="min-h-0 flex-1 overflow-y-auto px-4"
                >
                    {panel.render()}
                </div>
            )}
        </div>
    );
}
