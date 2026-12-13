import { experience } from "@/content/experience/experience";
import { projects } from "@/content/projects/projects";
import { skills } from "@/content/skills/skills";
import { explorerTree } from "@/content/workspace/explorer-tree";
import { PROJECT_CATEGORY_LABEL } from "@/entities/project";
import { EXPERIENCE_SHORT_LABEL } from "@/entities/skill";
import { allFiles } from "@/entities/workspace-file";
import { COMMAND_LIST } from "@/features/terminal";
import { experiencePath, projectPath, ROUTES } from "@/shared/constants/routes";

export type PaletteGroup = "Pages" | "Projects" | "Experience" | "Skills" | "Terminal";
export const PALETTE_GROUPS: PaletteGroup[] = ["Pages", "Projects", "Experience", "Skills", "Terminal"];

export type PaletteAction = { type: "navigate"; to: string } | { type: "terminal"; command: string };

export interface PaletteItem {
    id: string;
    group: PaletteGroup;
    label: string;
    hint: string;
    action: PaletteAction;
}

export const paletteItems: PaletteItem[] = [
    ...allFiles(explorerTree)
        .filter((f) => !f.id.startsWith("projects/") && !f.id.startsWith("experience/"))
        .map((f) => ({
            id: `page:${f.id}`,
            group: "Pages" as const,
            label: f.title,
            hint: f.id,
            action: { type: "navigate" as const, to: f.route },
        })),
    ...projects.map((p) => ({
        id: `project:${p.id}`,
        group: "Projects" as const,
        label: p.title,
        hint: `${PROJECT_CATEGORY_LABEL[p.category]} · ${p.technologies.slice(0, 3).join(", ")}`,
        action: { type: "navigate" as const, to: projectPath(p.id) },
    })),
    ...experience.map((e) => ({
        id: `experience:${e.id}`,
        group: "Experience" as const,
        label: `${e.company} — ${e.role}`,
        hint: `experience/${e.id}.md`,
        action: { type: "navigate" as const, to: experiencePath(e.id) },
    })),
    ...skills.map((s) => ({
        id: `skill:${s.id}`,
        group: "Skills" as const,
        label: s.name,
        hint: EXPERIENCE_SHORT_LABEL[s.experience],
        action: { type: "navigate" as const, to: `${ROUTES.skills}?skill=${s.id}` },
    })),
    ...COMMAND_LIST.filter((c) => !c.usage.includes("<")).map((c) => ({
        id: `terminal:${c.name}`,
        group: "Terminal" as const,
        label: `Run: ${c.name}`,
        hint: c.description,
        action: { type: "terminal" as const, command: c.name },
    })),
];

const MAX_RESULTS = 40;

export const searchPalette = (items: readonly PaletteItem[], query: string): PaletteItem[] => {
    const q = query.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    const scored = items
        .map((item, index) => {
            const haystack = `${item.label} ${item.hint}`.toLowerCase();
            if (!terms.every((t) => haystack.includes(t))) return null;
            const score = !q
                ? 0
                : item.label.toLowerCase().startsWith(q)
                  ? 0
                  : item.label.toLowerCase().includes(q)
                    ? 1
                    : 2;
            return { item, index, score };
        })
        .filter((x): x is { item: PaletteItem; index: number; score: number } => x !== null)
        .sort(
            (a, b) =>
                PALETTE_GROUPS.indexOf(a.item.group) - PALETTE_GROUPS.indexOf(b.item.group) ||
                a.score - b.score ||
                a.index - b.index
        );
    return scored.slice(0, MAX_RESULTS).map((x) => x.item);
};
