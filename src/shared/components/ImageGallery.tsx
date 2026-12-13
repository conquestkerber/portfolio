import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/shared/utils/cn";

import { Button } from "./Button";
import { Dialog } from "./Dialog";

export interface GalleryImage {
    src: string;
    alt: string;
    caption?: string;
}

export interface ImageGalleryProps {
    images: GalleryImage[];
    label: string;
    className?: string;
}

export function ImageGallery({ images, label, className }: ImageGalleryProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const current = openIndex === null ? undefined : images[openIndex];

    const step = (delta: 1 | -1) => {
        setOpenIndex((index) => (index === null ? index : (index + delta + images.length) % images.length));
    };

    useEffect(() => {
        if (openIndex === null || images.length < 2) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "ArrowRight") step(1);
            else if (event.key === "ArrowLeft") step(-1);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps -- step only uses setState and images.length
    }, [openIndex, images.length]);

    if (!images.length) return null;

    return (
        <section aria-label={label} className={className}>
            <ul className="grid [grid-template-columns:repeat(auto-fill,minmax(10rem,1fr))] gap-3">
                {images.map((image, index) => (
                    <li key={image.src}>
                        <button
                            type="button"
                            onClick={() => {
                                setOpenIndex(index);
                            }}
                            className="group block w-full overflow-hidden rounded-card border border-border bg-surface transition-base hover:border-border-strong"
                            aria-label={`Open image ${String(index + 1)} of ${String(images.length)}: ${image.alt}`}
                        >
                            <img
                                src={image.src}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="aspect-video w-full object-cover transition-base group-hover:scale-[1.02]"
                            />
                        </button>
                    </li>
                ))}
            </ul>
            <Dialog
                open={current !== undefined}
                onClose={() => {
                    setOpenIndex(null);
                }}
                title={current?.caption ?? label}
                size="lg"
                footer={
                    images.length > 1 ? (
                        <div className="flex w-full items-center justify-between gap-3">
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => {
                                    step(-1);
                                }}
                            >
                                <ChevronLeft /> Previous
                            </Button>
                            <span className="font-mono text-xs text-fg-muted" aria-live="polite">
                                {(openIndex ?? 0) + 1} / {images.length}
                            </span>
                            <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => {
                                    step(1);
                                }}
                            >
                                Next <ChevronRight />
                            </Button>
                        </div>
                    ) : undefined
                }
            >
                {current && (
                    <img
                        src={current.src}
                        alt={current.alt}
                        className={cn("max-h-[70vh] w-full rounded-control object-contain")}
                    />
                )}
            </Dialog>
        </section>
    );
}
