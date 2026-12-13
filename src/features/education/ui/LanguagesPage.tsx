import { Languages } from "lucide-react";

import { languages } from "@/content/education/education";
import { Card, PageHeader } from "@/shared/components";

export function LanguagesPage() {
    return (
        <div className="flex max-w-3xl flex-col gap-8 pb-8">
            <PageHeader file="languages.json" title="Languages" />
            <ul className="grid gap-4 @xl:grid-cols-2">
                {languages.map((language) => (
                    <li key={language.id}>
                        <Card className="flex items-center gap-4">
                            <Languages aria-hidden="true" className="size-6 shrink-0 text-cyan-text" />
                            <div>
                                <h2 className="font-semibold text-fg">{language.name}</h2>
                                <p className="text-sm text-fg-secondary">{language.level}</p>
                            </div>
                        </Card>
                    </li>
                ))}
            </ul>
        </div>
    );
}
