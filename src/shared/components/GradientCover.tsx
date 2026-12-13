import { useId } from "react";

import { cn } from "@/shared/utils/cn";

import { accentVar, type Accent } from "./accents";

export interface GradientCoverProps {
    accent: Accent;
    className?: string;
}

export function GradientCover({ accent, className }: GradientCoverProps) {
    const id = useId();
    return (
        <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 400 140"
            preserveAspectRatio="xMidYMid slice"
            className={cn("pointer-events-none", className)}
            style={{ color: accentVar(accent) }}
        >
            <defs>
                <radialGradient id={`${id}-glow`} cx="70%" cy="10%" r="70%">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`${id}-line`} x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
                    <stop offset="55%" stopColor="currentColor" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0.1" />
                </linearGradient>
            </defs>
            <rect width="400" height="140" fill={`url(#${id}-glow)`} />
            <path
                d="M0 96 C90 40 170 120 260 62 S360 18 400 34"
                fill="none"
                stroke={`url(#${id}-line)`}
                strokeWidth="2"
            />
            <path
                d="M0 112 C110 64 180 132 270 82 S370 40 400 56"
                fill="none"
                stroke={`url(#${id}-line)`}
                strokeWidth="1"
                opacity="0.6"
            />
            <path
                d="M40 130 C140 90 210 140 300 100 S380 72 400 80"
                fill="none"
                stroke={`url(#${id}-line)`}
                strokeWidth="0.75"
                opacity="0.35"
            />
        </svg>
    );
}
