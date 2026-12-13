import { type ExternalLink } from "@/shared/utils/links";

export type ProjectCategory = "professional" | "personal" | "academic";
export type ProjectStatus = "in-development" | "maintained" | "completed";
export type ProjectAccent = "news" | "travel" | "finance" | "archive" | "neutral";
export type FeatureStatus = "implemented" | "in-progress" | "planned";

export interface ProjectSummary {
    id: string;
    title: string;
    featuredTitle?: string;
    category: ProjectCategory;
    status: ProjectStatus;
    summary: string;
    technologies: string[];
    experienceId?: string;
    context: string;
    accent: ProjectAccent;
    monogram: string;
    featured?: boolean;
}

export interface TitledText {
    title: string;
    description: string;
}

export interface CaseStudy {
    id: string;
    title: string;
    summary: string;
    points: string[];
}

export interface ProjectFeature {
    title: string;
    status: FeatureStatus;
    description?: string;
}

export interface RoadmapMilestone {
    title: string;
    status: FeatureStatus;
    items: string[];
}

export interface ProjectMedia {
    src: string;
    alt: string;
    caption?: string;
}

export interface Project extends ProjectSummary {
    overview: string;
    problem?: string;
    objectives?: string[];
    role?: string;
    responsibilities?: string[];
    architecture?: { summary: string; points?: string[] };
    challenges?: TitledText[];
    decisions?: TitledText[];
    caseStudies?: CaseStudy[];
    features?: ProjectFeature[];
    research?: TitledText[];
    roadmap?: RoadmapMilestone[];
    testing?: string[];
    media?: ProjectMedia[];
    outcomes?: string[];
    futureImprovements?: string[];
    links?: ExternalLink[];
    notes?: string[];
}
