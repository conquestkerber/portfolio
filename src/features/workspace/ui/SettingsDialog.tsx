import { RotateCcw } from "lucide-react";
import { useId } from "react";

import { Button, Dialog } from "@/shared/components";

import { WORKSPACE_SHORTCUTS } from "../model/use-workspace-shortcuts";
import { useWorkspaceStore } from "../model/workspace-store";

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
    const id = useId();
    return (
        <div className="flex items-center justify-between gap-4 py-2">
            <label htmlFor={id} className="text-sm text-fg">
                {label}
            </label>
            <input
                id={id}
                type="checkbox"
                role="switch"
                checked={checked}
                onChange={(event) => {
                    onChange(event.target.checked);
                }}
                className="size-4 accent-primary"
            />
        </div>
    );
}

export function SettingsDialog() {
    const open = useWorkspaceStore((s) => s.settingsOpen);
    const setOpen = useWorkspaceStore((s) => s.setSettingsOpen);
    const sidebarView = useWorkspaceStore((s) => s.sidebarView);
    const setSidebarView = useWorkspaceStore((s) => s.setSidebarView);
    const inspectorOpen = useWorkspaceStore((s) => s.inspectorOpen);
    const setInspectorOpen = useWorkspaceStore((s) => s.setInspectorOpen);
    const panelOpen = useWorkspaceStore((s) => s.panelOpen);
    const setPanelOpen = useWorkspaceStore((s) => s.setPanelOpen);
    const resetLayout = useWorkspaceStore((s) => s.resetLayout);

    return (
        <Dialog
            open={open}
            onClose={() => {
                setOpen(false);
            }}
            title="Workspace settings"
            description="Layout preferences are saved in this browser only."
            footer={
                <>
                    <Button variant="ghost" onClick={resetLayout}>
                        <RotateCcw /> Restore default layout
                    </Button>
                    <Button
                        onClick={() => {
                            setOpen(false);
                        }}
                    >
                        Done
                    </Button>
                </>
            }
        >
            <div className="divide-y divide-border">
                <Toggle
                    label="Show explorer sidebar"
                    checked={sidebarView !== null}
                    onChange={(v) => {
                        setSidebarView(v ? "explorer" : null);
                    }}
                />
                <Toggle label="Show context inspector" checked={inspectorOpen} onChange={setInspectorOpen} />
                <Toggle label="Show developer tools panel" checked={panelOpen} onChange={setPanelOpen} />
            </div>
            <h3 className="mt-5 mb-2 text-xs font-semibold tracking-wider text-fg-muted uppercase">
                Keyboard shortcuts
            </h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
                {WORKSPACE_SHORTCUTS.map((s) => (
                    <div key={s.keys} className="contents">
                        <dt>
                            <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-2xs text-fg">
                                {s.keys}
                            </kbd>
                        </dt>
                        <dd className="text-fg-secondary">{s.description}</dd>
                    </div>
                ))}
            </dl>
        </Dialog>
    );
}
