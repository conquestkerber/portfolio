import { LayoutGrid, List } from "lucide-react";
import { useId, useMemo } from "react";
import { useSearchParams } from "react-router";

import { projects } from "@/content/projects/projects";
import {
    allTechnologies,
    filterProjects,
    isProjectCategory,
    PROJECT_CATEGORIES,
    PROJECT_CATEGORY_PLURAL,
    type ProjectCategory,
    type ProjectSummary,
} from "@/entities/project";
import { Button, EmptyState, IconButton, SearchInput, PageHeader } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

import { ProjectCard } from "./ProjectCard";
import { ProjectListItem } from "./ProjectListItem";

type View = "grid" | "list";

interface Group {
    id: string;
    title: string;
    items: ProjectSummary[];
    compact?: boolean;
}

export function ProjectCatalog() {
    const [params, setParams] = useSearchParams();
    const techSelectId = useId();

    const categoryParam = params.get("category");
    const category: ProjectCategory | null = isProjectCategory(categoryParam) ? categoryParam : null;
    const technologies = useMemo(() => allTechnologies(projects), []);
    const techParam = params.get("tech");
    const technology = techParam && technologies.includes(techParam) ? techParam : null;
    const query = params.get("q") ?? "";
    const view: View = params.get("view") === "list" ? "list" : "grid";

    const update = (key: string, value: string | null) => {
        setParams(
            (prev) => {
                const next = new URLSearchParams(prev);
                if (value) next.set(key, value);
                else next.delete(key);
                return next;
            },
            { replace: true }
        );
    };

    const results = useMemo(
        () => filterProjects(projects, { category, technology, query }),
        [category, technology, query]
    );
    const isFiltered = Boolean(category ?? technology ?? query);

    const groups: Group[] = isFiltered
        ? [{ id: "results", title: "Results", items: results }]
        : [
              { id: "featured", title: "Featured", items: results.filter((p) => p.featured) },
              ...PROJECT_CATEGORIES.map((c) => ({
                  id: c,
                  title: c === "academic" ? "Academic & faculty projects" : `${PROJECT_CATEGORY_PLURAL[c]} projects`,
                  items: results.filter((p) => !p.featured && p.category === c),
                  compact: c === "academic",
              })),
          ].filter((g) => g.items.length > 0);

    const countFor = (c: ProjectCategory | null) => filterProjects(projects, { category: c, technology, query }).length;

    return (
        <div className="flex flex-col gap-6 pb-8">
            <PageHeader
                file="projects/"
                title="Projects"
                description="Professional, personal and academic work — open any project for its case study."
            />

            <div className="flex flex-col gap-4 rounded-card border border-border bg-sidebar p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div role="group" aria-label="Category" className="flex flex-wrap gap-1.5">
                        {[null, ...PROJECT_CATEGORIES].map((c) => (
                            <button
                                key={c ?? "all"}
                                type="button"
                                aria-pressed={category === c}
                                onClick={() => {
                                    update("category", c);
                                }}
                                className={cn(
                                    "inline-flex h-8 items-center gap-2 rounded-full border px-3 text-sm transition-base",
                                    category === c
                                        ? "border-primary bg-primary/15 text-fg"
                                        : "border-border text-fg-secondary hover:border-border-strong hover:text-fg"
                                )}
                            >
                                {c ? PROJECT_CATEGORY_PLURAL[c] : "All"}
                                <span className="font-mono text-2xs text-fg-muted">{countFor(c)}</span>
                            </button>
                        ))}
                    </div>
                    <div role="group" aria-label="Layout" className="flex gap-1">
                        <IconButton
                            label="Grid layout"
                            icon={<LayoutGrid />}
                            pressed={view === "grid"}
                            onClick={() => {
                                update("view", null);
                            }}
                        />
                        <IconButton
                            label="List layout"
                            icon={<List />}
                            pressed={view === "list"}
                            onClick={() => {
                                update("view", "list");
                            }}
                        />
                    </div>
                </div>
                <div className="grid gap-3 @2xl:grid-cols-[minmax(0,1fr)_16rem]">
                    <SearchInput
                        label="Search projects"
                        placeholder="Search projects, e.g. “match center” or “Supabase”…"
                        value={query}
                        onValueChange={(value) => {
                            update("q", value || null);
                        }}
                    />
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor={techSelectId} className="sr-only">
                            Filter by technology
                        </label>
                        <select
                            id={techSelectId}
                            value={technology ?? ""}
                            onChange={(event) => {
                                update("tech", event.target.value || null);
                            }}
                            className="h-9 rounded-control border border-border bg-sidebar px-3 text-sm text-fg transition-base hover:border-border-strong focus-visible:border-primary"
                        >
                            <option value="">All technologies</option>
                            {technologies.map((tech) => (
                                <option key={tech} value={tech}>
                                    {tech}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            <p role="status" className="text-sm text-fg-secondary">
                {results.length} {results.length === 1 ? "project" : "projects"}
                {isFiltered && " match the current filters"}
            </p>

            {results.length === 0 ? (
                <EmptyState
                    title="No projects match"
                    description="Try another technology or search term."
                    action={
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => {
                                setParams(view === "list" ? { view: "list" } : {}, { replace: true });
                            }}
                        >
                            Clear filters
                        </Button>
                    }
                />
            ) : (
                groups.map((group) => (
                    <section key={group.id} aria-labelledby={`group-${group.id}`} className="flex flex-col gap-3">
                        <h2 id={`group-${group.id}`} className={cn("text-lg font-semibold", isFiltered && "sr-only")}>
                            {group.title}
                        </h2>
                        {view === "grid" ? (
                            <ul
                                className={cn(
                                    "grid gap-4",
                                    group.compact
                                        ? "[grid-template-columns:repeat(auto-fill,minmax(14rem,1fr))]"
                                        : "[grid-template-columns:repeat(auto-fill,minmax(15rem,1fr))]"
                                )}
                            >
                                {group.items.map((project) => (
                                    <li key={project.id} className="flex">
                                        <ProjectCard
                                            project={project}
                                            featured={group.id === "featured"}
                                            compact={Boolean(group.compact)}
                                            className="w-full"
                                        />
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <ul className="flex flex-col gap-2">
                                {group.items.map((project) => (
                                    <li key={project.id}>
                                        <ProjectListItem project={project} />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </section>
                ))
            )}
        </div>
    );
}
