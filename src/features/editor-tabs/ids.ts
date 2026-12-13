export const EDITOR_PANEL_ID = "editor-content";

export const editorTabDomId = (fileId: string): string => `tab-${fileId.replace(/[^a-zA-Z0-9-]/g, "-")}`;
