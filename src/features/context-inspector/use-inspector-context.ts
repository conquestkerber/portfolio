import { matchPath, useLocation } from "react-router";

import { experience } from "@/content/experience/experience";
import { projects } from "@/content/projects/projects";
import { skillCategories, skills } from "@/content/skills/skills";
import { explorerTree } from "@/content/workspace/explorer-tree";
import { findExperience, type Experience } from "@/entities/experience";
import { findProject, type Project } from "@/entities/project";
import { findSkill, type Skill, type SkillCategory } from "@/entities/skill";
import { findNodeByRoute, type WorkspaceNode } from "@/entities/workspace-file";

export type InspectorContext =
    | { kind: "skill"; skill: Skill }
    | { kind: "project"; project: Project }
    | { kind: "experience"; item: Experience }
    | { kind: "core" }
    | { kind: "skill-file"; category: SkillCategory }
    | { kind: "file"; node: WorkspaceNode }
    | { kind: "none" };

export function useInspectorContext(): InspectorContext {
    const { pathname, search } = useLocation();
    const skillId = new URLSearchParams(search).get("skill");
    const skill = skillId ? findSkill(skills, skillId) : undefined;
    if (skill) return { kind: "skill", skill };

    const projectMatch = matchPath("/projects/:projectId", pathname);
    const project = projectMatch?.params.projectId ? findProject(projects, projectMatch.params.projectId) : undefined;
    if (project) return { kind: "project", project };

    const experienceMatch = matchPath("/experience/:experienceId", pathname);
    const item = experienceMatch?.params.experienceId
        ? findExperience(experience, experienceMatch.params.experienceId)
        : undefined;
    if (item) return { kind: "experience", item };

    if (pathname === "/") return { kind: "core" };

    const skillFileMatch = matchPath("/skills/:category", pathname);
    if (skillFileMatch?.params.category) {
        const category = skillCategories.find((c) => c.id === skillFileMatch.params.category);
        if (category) return { kind: "skill-file", category };
    }

    const node = findNodeByRoute(explorerTree, pathname);
    return node ? { kind: "file", node } : { kind: "none" };
}
