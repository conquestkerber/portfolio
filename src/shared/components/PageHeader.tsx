import { type ReactNode } from "react";

import { SectionHeader } from "./SectionHeader";

export function PageHeader({ file, title, description }: { file: string; title: string; description?: ReactNode }) {
    return <SectionHeader level={1} eyebrow={`// ${file}`} title={title} {...(description ? { description } : {})} />;
}
