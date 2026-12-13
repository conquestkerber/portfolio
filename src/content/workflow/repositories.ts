export interface Repository {
    name: string;
    url: string;
    description: string;
    projectId?: string;
}

export const repositories: Repository[] = [];
