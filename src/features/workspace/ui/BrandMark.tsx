import { useId } from "react";

export function BrandMark() {
    const id = useId();
    return (
        <svg aria-hidden="true" viewBox="0 0 32 32" className="size-7 shrink-0">
            <defs>
                <linearGradient id={id} x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0" stopColor="var(--color-primary)" />
                    <stop offset="1" stopColor="var(--color-purple)" />
                </linearGradient>
            </defs>
            <path
                d="M11 9 5 16l6 7M21 9l6 7-6 7M18 6l-4 20"
                fill="none"
                stroke={`url(#${id})`}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
