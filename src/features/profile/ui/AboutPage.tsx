import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { aboutSections, profile } from "@/content/profile/profile";
import { ROUTES } from "@/shared/constants/routes";
import { PageHeader } from "@/shared/components";

export function AboutPage() {
    return (
        <article className="flex max-w-3xl flex-col gap-8 pb-8">
            <PageHeader file="about.tsx" title="About Me" description={profile.summary[0]} />

            <nav aria-label="On this page" className="flex flex-wrap gap-2">
                {aboutSections.map((section) => (
                    <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="rounded-full border border-border px-3 py-1 text-xs text-fg-secondary transition-base hover:border-border-strong hover:text-fg"
                    >
                        {section.title}
                    </a>
                ))}
            </nav>

            {aboutSections.map((section) => (
                <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-title`}
                    className="scroll-mt-4"
                >
                    <h2 id={`${section.id}-title`} className="text-xl font-semibold text-fg">
                        {section.title}
                    </h2>
                    {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="mt-3 leading-relaxed text-fg-secondary">
                            {paragraph}
                        </p>
                    ))}
                </section>
            ))}

            <div className="flex flex-wrap gap-4 border-t border-border pt-6 text-sm">
                <Link
                    to={ROUTES.experience}
                    className="inline-flex items-center gap-1 font-medium text-primary-text hover:underline"
                >
                    Professional experience <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link
                    to={ROUTES.projects}
                    className="inline-flex items-center gap-1 font-medium text-primary-text hover:underline"
                >
                    Projects <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link
                    to={ROUTES.contact}
                    className="inline-flex items-center gap-1 font-medium text-primary-text hover:underline"
                >
                    Contact <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
            </div>
        </article>
    );
}
