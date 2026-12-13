import { education, languages } from "@/content/education/education";
import { experience } from "@/content/experience/experience";
import { profile } from "@/content/profile/profile";
import { projects } from "@/content/projects/projects";
import { skillCategories, skills } from "@/content/skills/skills";
import { experienceDuration, sortExperience } from "@/entities/experience";
import { PROJECT_CATEGORY_LABEL, PROJECT_STATUS_LABEL } from "@/entities/project";
import { EXPERIENCE_LABEL, findSkill, findSkillByName } from "@/entities/skill";
import { experiencePath, projectPath, ROUTES } from "@/shared/constants/routes";
import { formatPeriod } from "@/shared/utils/period";

export type OutputLine =
    | { kind: "text"; text: string }
    | { kind: "heading"; text: string }
    | { kind: "item"; label: string; detail?: string; to?: string }
    | { kind: "error"; text: string }
    | { kind: "hint"; text: string };

export interface CommandResult {
    lines: OutputLine[];
    navigate?: string;
    clear?: boolean;
}

interface CommandDef {
    name: string;
    usage: string;
    description: string;
    run: (args: string[]) => CommandResult;
}

const text = (t: string): OutputLine => ({ kind: "text", text: t });
const heading = (t: string): OutputLine => ({ kind: "heading", text: t });
const hint = (t: string): OutputLine => ({ kind: "hint", text: t });
const error = (t: string): OutputLine => ({ kind: "error", text: t });

export const PROJECT_ALIASES: Record<string, string> = {
    "3p": "3p-travel",
    sk: "sportklub",
    forbes: "forbes-adria",
    tenfore: "tenfore-back-office",
    portfolio: "developer-portfolio",
    jogging: "jogging-app",
};

const resolveProject = (arg: string) => {
    const key = arg.toLowerCase();
    const id = PROJECT_ALIASES[key] ?? key;
    return projects.find((p) => p.id === id);
};

const resolveSkill = (arg: string) =>
    findSkill(skills, arg.toLowerCase()) ?? findSkillByName(skills, arg.replace(/-/g, " "));

const COMMANDS: CommandDef[] = [
    {
        name: "help",
        usage: "help",
        description: "list available commands",
        run: () => ({
            lines: [
                heading("Available commands"),
                ...COMMANDS.map((c) => ({ kind: "item" as const, label: c.usage, detail: c.description })),
                hint("Tip: ↑/↓ browse history, Tab completes, Ctrl/⌘+K opens the command palette."),
            ],
        }),
    },
    {
        name: "whoami",
        usage: "whoami",
        description: "short introduction",
        run: () => ({
            lines: [heading(profile.name), text(profile.title), text(profile.headline), text(profile.intro)],
        }),
    },
    {
        name: "about",
        usage: "about",
        description: "open the detailed introduction",
        run: () => ({ lines: [...profile.summary.map(text), hint("Opening about.tsx…")], navigate: ROUTES.about }),
    },
    {
        name: "experience",
        usage: "experience",
        description: "professional experience timeline",
        run: () => ({
            lines: [
                heading("Professional experience"),
                ...sortExperience(experience).map((e) => ({
                    kind: "item" as const,
                    label: `${e.role} @ ${e.company}`,
                    detail: `${formatPeriod(e.period)} · ${experienceDuration(e)}`,
                    to: experiencePath(e.id),
                })),
            ],
        }),
    },
    {
        name: "projects",
        usage: "projects",
        description: "list projects",
        run: () => ({
            lines: [
                heading("Projects"),
                ...projects.map((p) => ({
                    kind: "item" as const,
                    label: p.id,
                    detail: `${p.title} — ${PROJECT_CATEGORY_LABEL[p.category]}${p.status === "in-development" ? `, ${PROJECT_STATUS_LABEL[p.status]}` : ""}`,
                    to: projectPath(p.id),
                })),
                hint("Open one with: project <id>  (aliases: 3p, sk, forbes, tenfore)"),
            ],
        }),
    },
    {
        name: "project",
        usage: "project <id>",
        description: "open a project case study",
        run: ([arg]) => {
            if (!arg) return { lines: [error("Usage: project <id>   e.g. project 3p")] };
            const project = resolveProject(arg);
            if (!project) return { lines: [error(`Unknown project: ${arg}`), hint("Type `projects` to list ids.")] };
            return {
                lines: [
                    heading(project.title),
                    text(project.summary),
                    hint(`Opening projects/${project.category}/${project.id}.md…`),
                ],
                navigate: projectPath(project.id),
            };
        },
    },
    {
        name: "skills",
        usage: "skills",
        description: "skills by category (professional experience)",
        run: () => ({
            lines: [
                heading("Skills — professional experience"),
                ...skillCategories.map((c) => ({
                    kind: "item" as const,
                    label: c.title,
                    detail:
                        skills
                            .filter((s) => s.category === c.id && s.experience === "professional")
                            .map((s) => s.name)
                            .join(", ") || "—",
                })),
                hint("Details: skill <name>   e.g. skill react-native"),
            ],
        }),
    },
    {
        name: "skill",
        usage: "skill <name>",
        description: "show where a technology was used",
        run: ([...rest]) => {
            const arg = rest.join(" ");
            if (!arg) return { lines: [error("Usage: skill <name>   e.g. skill rtk-query")] };
            const skill = resolveSkill(arg);
            if (!skill) return { lines: [error(`Unknown skill: ${arg}`), hint("Type `skills` for an overview.")] };
            const used = projects.filter((p) => skill.projectIds.includes(p.id)).map((p) => p.title);
            return {
                lines: [
                    heading(skill.name),
                    text(EXPERIENCE_LABEL[skill.experience]),
                    ...(used.length ? [text(`Used in: ${used.join(", ")}`)] : []),
                    ...(skill.applied ?? []).map((a) => ({ kind: "item" as const, label: "✓", detail: a })),
                ],
                navigate: `${ROUTES.skills}?skill=${skill.id}`,
            };
        },
    },
    {
        name: "education",
        usage: "education",
        description: "education and languages",
        run: () => ({
            lines: [
                heading("Education"),
                ...education.map((e) => ({
                    kind: "item" as const,
                    label: `${e.institution}, ${e.qualification}`,
                    detail: [e.location, e.focus].filter(Boolean).join(" · "),
                })),
                heading("Languages"),
                ...languages.map((l) => ({ kind: "item" as const, label: l.name, detail: l.level })),
            ],
        }),
    },
    {
        name: "workflow",
        usage: "workflow",
        description: "development process and tools",
        run: () => ({ lines: [hint("Opening workflow.md…")], navigate: ROUTES.workflow }),
    },
    {
        name: "contact",
        usage: "contact",
        description: "get in touch",
        run: () => ({
            lines: [heading("Contact"), { kind: "item", label: "email", detail: profile.email, to: ROUTES.contact }],
        }),
    },
    {
        name: "resume",
        usage: "resume",
        description: "open the CV",
        run: () => ({ lines: [hint("Opening resume.pdf…")], navigate: ROUTES.resume }),
    },
    { name: "clear", usage: "clear", description: "clear the terminal", run: () => ({ lines: [], clear: true }) },
];

export const COMMAND_NAMES = COMMANDS.map((c) => c.name);
export const COMMAND_LIST = COMMANDS.map(({ name, usage, description }) => ({ name, usage, description }));

export const MAX_INPUT_LENGTH = 200;

export const tokenize = (input: string): string[] => input.trim().split(/\s+/).filter(Boolean);

export function runCommand(input: string): CommandResult {
    if (input.length > MAX_INPUT_LENGTH) return { lines: [error("Input too long.")] };
    const [name, ...args] = tokenize(input);
    if (!name) return { lines: [] };
    const command = COMMANDS.find((c) => c.name === name.toLowerCase());
    if (!command)
        return { lines: [error(`command not found: ${name}`), hint("Type `help` to see available commands.")] };
    return command.run(args);
}

export function complete(input: string): string {
    const endsWithSpace = /\s$/.test(input);
    const tokens = tokenize(input);
    const pick = (prefix: string, options: string[]): [string | undefined, boolean] => {
        const matches = [...new Set(options.filter((o) => o.startsWith(prefix.toLowerCase())))];
        if (!matches.length) return [undefined, false];
        if (matches.length === 1) return [matches[0], true];
        const lcp = matches.reduce((acc, m) => {
            let i = 0;
            while (i < acc.length && acc[i] === m[i]) i += 1;
            return acc.slice(0, i);
        });
        return [lcp, false];
    };
    if (tokens.length === 1 && !endsWithSpace) {
        const [match, unique] = pick(tokens[0] ?? "", COMMAND_NAMES);
        return match ? `${match}${unique ? " " : ""}` : input;
    }
    if (tokens.length === 2 && !endsWithSpace) {
        const [cmd, partial = ""] = tokens;
        const options =
            cmd === "project"
                ? [...Object.keys(PROJECT_ALIASES), ...projects.map((p) => p.id)]
                : cmd === "skill"
                  ? skills.map((s) => s.id)
                  : [];
        const [match] = pick(partial, options);
        return match ? `${cmd ?? ""} ${match}` : input;
    }
    return input;
}
