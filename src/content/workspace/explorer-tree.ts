import {
    type WorkspaceFile,
    type WorkspaceFolder,
    type WorkspaceNode,
    type WorkspaceSection,
} from "@/entities/workspace-file";
import { PROJECT_CATEGORIES, type ProjectCategory } from "@/entities/project";
import { experiencePath, projectPath, ROUTES } from "@/shared/constants/routes";

import { experience } from "../experience/experience";
import { projects } from "../projects/projects";
import { skillCategories } from "../skills/skills";

const PROJECT_FOLDER_TITLE: Record<ProjectCategory, string> = {
    professional: "Professional Projects",
    personal: "Personal Projects",
    academic: "Academic Projects",
};

const file = (id: string, title: string, route: string, section: WorkspaceSection): WorkspaceFile => ({
    kind: "file",
    id,
    name: id.split("/").at(-1) ?? id,
    title,
    route,
    section,
});

const folder = (
    id: string,
    title: string,
    section: WorkspaceSection,
    children: WorkspaceNode[],
    route?: string
): WorkspaceFolder => ({
    kind: "folder",
    id,
    name: id.replace(/\/$/, "").split("/").at(-1) ?? id,
    title,
    section,
    children,
    ...(route ? { route } : {}),
});

export const WORKSPACE_ROOT_NAME = "stefan-mladenovic";

export const explorerTree: WorkspaceNode[] = [
    file("README.md", "Home", ROUTES.home, "home"),
    file("about.tsx", "About Me", ROUTES.about, "about"),
    folder(
        "experience/",
        "Professional Experience",
        "experience",
        experience.map((e) =>
            file(`experience/${e.id}.md`, `${e.company} — ${e.role}`, experiencePath(e.id), "experience")
        ),
        ROUTES.experience
    ),
    folder(
        "projects/",
        "Projects",
        "projects",
        PROJECT_CATEGORIES.map((category) =>
            folder(
                `projects/${category}/`,
                PROJECT_FOLDER_TITLE[category],
                "projects",
                projects
                    .filter((p) => p.category === category)
                    .map((p) => file(`projects/${category}/${p.id}.md`, p.title, projectPath(p.id), "projects"))
            )
        ),
        ROUTES.projects
    ),
    folder(
        "skills/",
        "Skills",
        "skills",
        skillCategories.map((c) => file(`skills/${c.id}.ts`, c.title, `${ROUTES.skills}/${c.id}`, "skills")),
        ROUTES.skills
    ),
    file("workflow.md", "Development Workflow", ROUTES.workflow, "workflow"),
    file("education.json", "Education", ROUTES.education, "education"),
    file("languages.json", "Languages", ROUTES.languages, "education"),
    file("contact.tsx", "Contact", ROUTES.contact, "contact"),
    file("resume.pdf", "Resume", ROUTES.resume, "contact"),
];
