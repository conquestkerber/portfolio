import { useId } from "react";

import { cn } from "@/shared/utils/cn";

export function HeroGlyph({ className }: { className?: string }) {
    const id = useId();
    return (
        <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 420 220"
            className={cn("pointer-events-none", className)}
        >
            <defs>
                <linearGradient id={`${id}-mark`} x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" />
                    <stop offset="100%" stopColor="var(--color-purple)" />
                </linearGradient>
                <linearGradient id={`${id}-trail`} x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0" />
                    <stop offset="50%" stopColor="var(--color-primary)" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="var(--color-purple)" stopOpacity="0.9" />
                </linearGradient>
                <filter id={`${id}-blur`} x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="10" />
                </filter>
            </defs>
            <g filter={`url(#${id}-blur)`} opacity="0.55">
                <path
                    d="M170 40 L120 95 L170 150 M250 40 L300 95 L250 150 M228 28 L192 162"
                    stroke={`url(#${id}-mark)`}
                    strokeWidth="18"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
            <path
                d="M170 40 L120 95 L170 150 M250 40 L300 95 L250 150 M228 28 L192 162"
                stroke={`url(#${id}-mark)`}
                strokeWidth="14"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M0 200 C120 170 220 215 330 160 S410 120 420 110"
                fill="none"
                stroke={`url(#${id}-trail)`}
                strokeWidth="2"
            />
            <path
                d="M0 212 C140 186 240 222 340 176 S412 140 420 132"
                fill="none"
                stroke={`url(#${id}-trail)`}
                strokeWidth="1"
                opacity="0.5"
            />
        </svg>
    );
}
