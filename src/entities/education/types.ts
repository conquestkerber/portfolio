export interface Education {
    id: string;
    institution: string;
    qualification: string;
    location: string;
    focus?: string;
    projectIds: string[];
}

export interface Language {
    id: string;
    name: string;
    level: string;
}
