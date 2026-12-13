import { useParams } from "react-router";

import { experience } from "@/content/experience/experience";
import { findExperience } from "@/entities/experience";
import { ExperienceDetail } from "@/features/experience";

import { NotFoundPage } from "./NotFoundPage";

export function ExperienceDetailRoute() {
    const { experienceId = "" } = useParams();
    return findExperience(experience, experienceId) ? <ExperienceDetail /> : <NotFoundPage />;
}
