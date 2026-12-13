import { Check, Copy, Download, FileText, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";

import { profile } from "@/content/profile/profile";
import { siteConfig } from "@/content/profile/site";
import { Button, buttonClasses, Card, PageHeader } from "@/shared/components";
import { ROUTES } from "@/shared/constants/routes";

type CopyState = "idle" | "copied" | "failed";

export function ContactPage() {
    const [copyState, setCopyState] = useState<CopyState>("idle");
    const { github, linkedin } = siteConfig.social;

    useEffect(() => {
        if (copyState === "idle") return;
        const timer = window.setTimeout(() => {
            setCopyState("idle");
        }, 2500);
        return () => {
            window.clearTimeout(timer);
        };
    }, [copyState]);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopyState("copied");
        } catch {
            setCopyState("failed");
        }
    };

    return (
        <div className="flex max-w-3xl flex-col gap-8 pb-8">
            <PageHeader
                file="contact.tsx"
                title="Contact"
                description="For more information, collaboration or job opportunities, please get in touch by email."
            />

            <Card as="section" aria-labelledby="email-title" className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <Mail aria-hidden="true" className="size-6 text-primary-text" />
                    <h2 id="email-title" className="text-lg font-semibold">
                        Email
                    </h2>
                </div>
                <p className="font-mono text-base break-all text-fg">{profile.email}</p>
                <div className="flex flex-wrap items-center gap-3">
                    <a href={`mailto:${profile.email}`} className={buttonClasses()}>
                        <Mail aria-hidden="true" /> Send an email
                    </a>
                    <Button variant="secondary" onClick={() => void copyEmail()}>
                        {copyState === "copied" ? <Check /> : <Copy />} Copy address
                    </Button>
                    <span role="status" className="text-sm text-fg-secondary">
                        {copyState === "copied" && "Email address copied."}
                        {copyState === "failed" && "Copy failed — please select the address above."}
                    </span>
                </div>
            </Card>

            {(github ?? linkedin) !== null && (
                <Card as="section" aria-labelledby="profiles-title">
                    <h2 id="profiles-title" className="text-lg font-semibold">
                        Profiles
                    </h2>
                    <ul className="mt-3 flex flex-col gap-2 text-sm">
                        {github && (
                            <li>
                                <a
                                    href={github}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="text-primary-text hover:underline"
                                >
                                    GitHub (opens in a new tab)
                                </a>
                            </li>
                        )}
                        {linkedin && (
                            <li>
                                <a
                                    href={linkedin}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    className="text-primary-text hover:underline"
                                >
                                    LinkedIn (opens in a new tab)
                                </a>
                            </li>
                        )}
                    </ul>
                </Card>
            )}

            <Card
                as="section"
                aria-labelledby="resume-title"
                className="flex flex-wrap items-center justify-between gap-4"
            >
                <div>
                    <h2 id="resume-title" className="text-lg font-semibold">
                        Resume
                    </h2>
                    <p className="text-sm text-fg-secondary">The full CV in PDF format.</p>
                </div>
                <div className="flex flex-wrap gap-3">
                    <Link to={ROUTES.resume} className={buttonClasses({ variant: "secondary" })}>
                        <FileText aria-hidden="true" /> View resume
                    </Link>
                    <a
                        href={siteConfig.cvPath}
                        download={siteConfig.cvDownloadName}
                        className={buttonClasses({ variant: "secondary" })}
                    >
                        <Download aria-hidden="true" /> Download CV
                    </a>
                </div>
            </Card>
        </div>
    );
}
