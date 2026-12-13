import { ROUTES } from "@/shared/constants/routes";

export const MAIN_NAV = [
    { to: ROUTES.home, label: "Home", end: true },
    { to: ROUTES.projects, label: "Projects", end: false },
    { to: ROUTES.experience, label: "Experience", end: false },
    { to: ROUTES.skills, label: "Skills", end: false },
    { to: ROUTES.workflow, label: "Workflow", end: false },
    { to: ROUTES.education, label: "Education", end: false },
    { to: ROUTES.contact, label: "Contact", end: false },
] as const;
