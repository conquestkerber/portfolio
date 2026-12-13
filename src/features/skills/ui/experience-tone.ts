import { type ExperienceLevel } from "@/entities/skill";
import { type BadgeTone } from "@/shared/components";

export const EXPERIENCE_TONE: Record<ExperienceLevel, BadgeTone> = {
    professional: "primary",
    personal: "purple",
    academic: "success",
    learning: "neutral",
};
