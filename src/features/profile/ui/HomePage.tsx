import { ArrowRight, Blocks, Download, Layers, Monitor, Smartphone } from "lucide-react";
import { Link } from "react-router";

import { profile } from "@/content/profile/profile";
import { siteConfig } from "@/content/profile/site";
import { projects } from "@/content/projects/projects";
import { featuredProjects } from "@/entities/project";
import { ProjectCard } from "@/features/projects";
import { buttonClasses, Card, HeroGlyph, SectionHeader } from "@/shared/components";
import { ROUTES } from "@/shared/constants/routes";

const FOCUS_ICONS = { mobile: Smartphone, web: Monitor, delivery: Layers } as const;

export function HomePage() {
    return (
        <div className="flex flex-col gap-12 pb-8">
            <section
                aria-labelledby="home-title"
                className="grid gap-8 @5xl:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] @5xl:gap-10"
            >
                <div className="max-w-3xl">
                    <p className="font-mono text-sm text-fg-muted">{"// Welcome to my developer workspace"}</p>
                    <h1 id="home-title" className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                        {profile.name}
                    </h1>
                    <p className="mt-2 bg-linear-to-r from-primary-text to-purple-text bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">
                        {profile.title}
                    </p>
                    <p className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
                        Building scalable web <span className="text-purple-text">&amp;</span> mobile experiences.
                    </p>
                    <p className="mt-4 max-w-2xl text-base text-fg-secondary">{profile.intro}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link to={ROUTES.projects} className={buttonClasses({ size: "lg" })}>
                            <Blocks aria-hidden="true" /> View Projects <ArrowRight aria-hidden="true" />
                        </Link>
                        <a
                            href={siteConfig.cvPath}
                            download={siteConfig.cvDownloadName}
                            className={buttonClasses({ variant: "secondary", size: "lg" })}
                        >
                            <Download aria-hidden="true" /> Download CV
                        </a>
                    </div>
                </div>

                <div className="flex flex-col">
                    <HeroGlyph className="hidden h-36 w-full @5xl:block" />
                    <h2 className="sr-only">Focus areas</h2>
                    <ul className="grid divide-y divide-border @xl:grid-cols-3 @xl:gap-6 @xl:divide-y-0 @5xl:grid-cols-1 @5xl:gap-0 @5xl:divide-y">
                        {profile.focusAreas.map((area) => {
                            const Icon = FOCUS_ICONS[area.id];
                            return (
                                <li key={area.id} className="flex items-center gap-4 py-3.5">
                                    <Icon aria-hidden="true" className="size-6 shrink-0 text-fg-secondary" />
                                    <div>
                                        <h3 className="text-sm font-semibold text-fg">{area.title}</h3>
                                        <p className="text-xs text-fg-muted">{area.technologies.join(", ")}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            <section aria-labelledby="featured-title" className="flex flex-col gap-5 border-t border-border pt-8">
                <SectionHeader
                    id="featured-title"
                    title="Featured Projects"
                    action={
                        <Link
                            to={ROUTES.projects}
                            className="inline-flex items-center gap-1 text-sm font-medium text-primary-text hover:underline"
                        >
                            View All Projects <ArrowRight aria-hidden="true" className="size-4" />
                        </Link>
                    }
                />
                <ul className="grid [grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))] gap-4">
                    {featuredProjects(projects).map((project) => (
                        <li key={project.id} className="flex">
                            <ProjectCard project={project} featured className="w-full" />
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="summary-title" className="flex flex-col gap-4">
                <SectionHeader id="summary-title" title="Professional Summary" />
                <Card className="flex flex-col gap-3 text-sm leading-relaxed text-fg-secondary">
                    {profile.summary.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                    <Link
                        to={ROUTES.about}
                        className="inline-flex w-fit items-center gap-1 font-medium text-primary-text hover:underline"
                    >
                        More about me <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                </Card>
            </section>
        </div>
    );
}
