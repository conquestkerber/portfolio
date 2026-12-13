import { NavLink } from "react-router";

import { cn } from "@/shared/utils/cn";

export interface NavItemProps {
    to: string;
    label: string;
    end?: boolean;
}

export function NavItem({ to, label, end = false }: NavItemProps) {
    return (
        <NavLink
            to={to}
            end={end}
            className={({ isActive }) =>
                cn(
                    "relative inline-flex h-full items-center px-3 text-sm transition-base",
                    "after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:transition-base",
                    isActive
                        ? "text-fg after:bg-linear-to-r after:from-primary after:to-purple"
                        : "text-fg-secondary after:bg-transparent hover:text-fg"
                )
            }
        >
            {label}
        </NavLink>
    );
}
