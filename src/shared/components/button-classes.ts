import { cn } from "@/shared/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "subtle";
export type ButtonSize = "sm" | "md" | "lg";

const base =
    "inline-flex items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap select-none transition-base disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
    primary:
        "bg-linear-to-r from-primary-strong to-purple-strong text-fg-on-accent shadow-glow-primary hover:brightness-110 active:brightness-95",
    secondary: "border border-border-strong bg-transparent text-fg hover:border-fg-muted hover:bg-surface-interactive",
    ghost: "bg-transparent text-fg-secondary hover:bg-surface-interactive hover:text-fg",
    subtle: "bg-surface-interactive text-fg hover:bg-surface-hover",
};

const sizes: Record<ButtonSize, string> = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-11 px-6 text-sm",
};

export interface ButtonStyleOptions {
    variant?: ButtonVariant | undefined;
    size?: ButtonSize | undefined;
    fullWidth?: boolean | undefined;
}

export const buttonClasses = ({
    variant = "primary",
    size = "md",
    fullWidth = false,
}: ButtonStyleOptions = {}): string => cn(base, variants[variant], sizes[size], fullWidth && "w-full");
