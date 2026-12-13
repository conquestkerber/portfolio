import { Download, ExternalLink } from "lucide-react";

import { siteConfig } from "@/content/profile/site";
import { buttonClasses, PageHeader } from "@/shared/components";

export function ResumePage() {
    return (
        <div className="flex flex-col gap-6 pb-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <PageHeader file="resume.pdf" title="Resume" />
                <div className="flex flex-wrap gap-3">
                    <a href={siteConfig.cvPath} download={siteConfig.cvDownloadName} className={buttonClasses()}>
                        <Download aria-hidden="true" /> Download CV
                    </a>
                    <a
                        href={siteConfig.cvPath}
                        target="_blank"
                        rel="noreferrer"
                        className={buttonClasses({ variant: "secondary" })}
                    >
                        <ExternalLink aria-hidden="true" /> Open in new tab
                    </a>
                </div>
            </div>
            <object
                data={siteConfig.cvPath}
                type="application/pdf"
                aria-label="Resume of Stefan Mladenovic (PDF)"
                className="h-[75vh] min-h-96 w-full rounded-card border border-border bg-surface"
            >
                <p className="p-6 text-sm text-fg-secondary">
                    Your browser cannot display PDFs inline.{" "}
                    <a
                        href={siteConfig.cvPath}
                        download={siteConfig.cvDownloadName}
                        className="text-primary-text underline"
                    >
                        Download the CV
                    </a>{" "}
                    instead.
                </p>
            </object>
        </div>
    );
}
