import { ROUTES } from "@/shared/constants/routes";

export const skillHref = (skillId: string): string => `${ROUTES.skills}?skill=${encodeURIComponent(skillId)}`;
