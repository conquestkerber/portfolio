import { useParams } from "react-router";

import { projects } from "@/content/projects/projects";
import { findProject } from "@/entities/project";
import { ProjectDetail } from "@/features/projects";

import { NotFoundPage } from "./NotFoundPage";

export function ProjectDetailRoute() {
    const { projectId = "" } = useParams();
    return findProject(projects, projectId) ? <ProjectDetail /> : <NotFoundPage />;
}
