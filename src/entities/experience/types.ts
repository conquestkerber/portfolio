import { type ExternalLink } from "@/shared/utils/links";
import { type Period } from "@/shared/utils/period";

export interface Highlight {
    title: string;
    description: string;
}

export interface Experience {
    id: string;
    company: string;
    role: string;
    employment?: string;
    period: Period;
    industry?: string;
    location?: string;
    summary: string;
    highlights?: Highlight[];
    responsibilities?: string[];
    technologies: string[];
    projectIds: string[];
    links?: ExternalLink[];
}
