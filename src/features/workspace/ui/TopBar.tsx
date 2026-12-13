import { Download, FileText, Menu, Search } from "lucide-react";
import { Link } from "react-router";

import { siteConfig } from "@/content/profile/site";
import { buttonClasses, IconButton, NavItem, Tooltip } from "@/shared/components";
import { ROUTES } from "@/shared/constants/routes";
import { cn } from "@/shared/utils/cn";

import { MAIN_NAV } from "../model/navigation";
import { useWorkspaceStore } from "../model/workspace-store";
import { BrandMark } from "./BrandMark";

const externalLinkClasses =
    "size-8 items-center justify-center rounded-control text-fg-secondary transition-base hover:bg-surface-interactive hover:text-fg [&_svg]:size-4";

export function TopBar() {
    const { github, linkedin } = siteConfig.social;
    const setPaletteOpen = useWorkspaceStore((s) => s.setPaletteOpen);
    const drawer = useWorkspaceStore((s) => s.drawer);
    const setDrawer = useWorkspaceStore((s) => s.setDrawer);

    return (
        <header className="flex h-topbar shrink-0 items-center gap-2 border-b border-border bg-sidebar pr-2 pl-1 sm:gap-4 sm:pr-3 lg:pl-4">
            <IconButton
                label="Open menu"
                icon={<Menu />}
                size="lg"
                tooltip={false}
                aria-haspopup="dialog"
                aria-expanded={drawer === "navigation"}
                className="lg:hidden"
                onClick={() => {
                    setDrawer("navigation");
                }}
            />
            <Link to={ROUTES.home} className="flex shrink-0 items-center gap-2.5 rounded-control font-semibold text-fg">
                <BrandMark />
                <span className="sr-only text-sm whitespace-nowrap xl:not-sr-only">{siteConfig.brandName}</span>
            </Link>

            <nav aria-label="Main" className="hidden h-full min-w-0 flex-1 justify-center lg:flex">
                <ul className="flex h-full items-stretch">
                    {MAIN_NAV.map((item) => (
                        <li key={item.to} className="flex">
                            <NavItem to={item.to} label={item.label} end={item.end} />
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-1">
                <IconButton
                    label="Search"
                    icon={<Search />}
                    size="lg"
                    tooltip={false}
                    aria-haspopup="dialog"
                    className="md:hidden"
                    onClick={() => {
                        setPaletteOpen(true);
                    }}
                />
                <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-keyshortcuts="Control+K Meta+K"
                    onClick={() => {
                        setPaletteOpen(true);
                    }}
                    className="mr-1 hidden h-8 items-center gap-2 rounded-control border border-border px-2.5 text-xs text-fg-muted transition-base hover:border-border-strong hover:text-fg md:inline-flex"
                >
                    <Search aria-hidden="true" className="size-3.5" />
                    Search
                    <kbd className="rounded border border-border px-1 font-mono text-2xs">⌘K</kbd>
                </button>
                {github && (
                    <Tooltip label="GitHub profile" placement="bottom">
                        <a
                            href={github}
                            target="_blank"
                            rel="noreferrer noopener"
                            className={cn("inline-flex", externalLinkClasses)}
                            aria-label="GitHub profile (opens in a new tab)"
                        >
                            <span aria-hidden="true">GH</span>
                        </a>
                    </Tooltip>
                )}
                {linkedin && (
                    <Tooltip label="LinkedIn profile" placement="bottom">
                        <a
                            href={linkedin}
                            target="_blank"
                            rel="noreferrer noopener"
                            className={cn("inline-flex", externalLinkClasses)}
                            aria-label="LinkedIn profile (opens in a new tab)"
                        >
                            <span aria-hidden="true">in</span>
                        </a>
                    </Tooltip>
                )}
                <Tooltip label="View resume" placement="bottom">
                    <Link
                        to={ROUTES.resume}
                        className={cn("hidden sm:inline-flex", externalLinkClasses)}
                        aria-label="View resume"
                    >
                        <FileText aria-hidden="true" />
                    </Link>
                </Tooltip>
                <a
                    href={siteConfig.cvPath}
                    download={siteConfig.cvDownloadName}
                    className={cn(buttonClasses({ variant: "secondary", size: "sm" }), "ml-1")}
                >
                    <Download aria-hidden="true" />
                    <span className="sr-only sm:not-sr-only">Download CV</span>
                </a>
            </div>
        </header>
    );
}
