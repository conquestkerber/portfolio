export type WorkspaceSection =
    | "home"
    | "about"
    | "projects"
    | "experience"
    | "skills"
    | "workflow"
    | "education"
    | "contact";

interface BaseNode {
    id: string;
    name: string;
    title: string;
    route?: string;
    section: WorkspaceSection;
}

export interface WorkspaceFile extends BaseNode {
    kind: "file";
    route: string;
}

export interface WorkspaceFolder extends BaseNode {
    kind: "folder";
    children: WorkspaceNode[];
}

export type WorkspaceNode = WorkspaceFile | WorkspaceFolder;
