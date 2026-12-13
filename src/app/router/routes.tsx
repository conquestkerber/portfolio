import { type RouteObject } from "react-router";

import { WorkspaceLayout } from "@/app/layouts/WorkspaceLayout";
import { ExperienceDetailRoute } from "@/app/router/pages/ExperienceDetailRoute";
import { NotFoundPage } from "@/app/router/pages/NotFoundPage";
import { ProjectDetailRoute } from "@/app/router/pages/ProjectDetailRoute";
import { SkillCategoryRoute } from "@/app/router/pages/SkillCategoryRoute";
import { EducationPage, LanguagesPage } from "@/features/education";
import { ExperienceTimeline } from "@/features/experience";
import { AboutPage, ContactPage, HomePage, ResumePage } from "@/features/profile";
import { ProjectCatalog } from "@/features/projects";
import { SkillsExplorer } from "@/features/skills";
import { WorkflowPage } from "@/features/workflow";

export const routes: RouteObject[] = [
    {
        element: <WorkspaceLayout />,
        children: [
            { index: true, element: <HomePage /> },
            { path: "about", element: <AboutPage /> },
            { path: "experience", element: <ExperienceTimeline /> },
            { path: "experience/:experienceId", element: <ExperienceDetailRoute /> },
            { path: "projects", element: <ProjectCatalog /> },
            { path: "projects/:projectId", element: <ProjectDetailRoute /> },
            { path: "skills", element: <SkillsExplorer /> },
            { path: "skills/:category", element: <SkillCategoryRoute /> },
            { path: "workflow", element: <WorkflowPage /> },
            { path: "education", element: <EducationPage /> },
            { path: "languages", element: <LanguagesPage /> },
            { path: "contact", element: <ContactPage /> },
            { path: "resume", element: <ResumePage /> },
            { path: "*", element: <NotFoundPage /> },
        ],
    },
];
