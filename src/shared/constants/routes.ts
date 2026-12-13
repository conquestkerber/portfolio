export const ROUTES = {
    home: "/",
    about: "/about",
    experience: "/experience",
    projects: "/projects",
    skills: "/skills",
    workflow: "/workflow",
    education: "/education",
    languages: "/languages",
    contact: "/contact",
    resume: "/resume",
} as const;

export const projectPath = (projectId: string): string => `${ROUTES.projects}/${encodeURIComponent(projectId)}`;

export const experiencePath = (experienceId: string): string =>
    `${ROUTES.experience}/${encodeURIComponent(experienceId)}`;
