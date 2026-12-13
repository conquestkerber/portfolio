import { X } from "lucide-react";

import { type Skill } from "@/entities/skill";
import { Card, IconButton } from "@/shared/components";

import { SkillDetails } from "./SkillDetails";

export function SelectedSkillPanel({ skill, onClose }: { skill: Skill; onClose: () => void }) {
    return (
        <Card as="section" aria-label={`${skill.name} details`} className="relative xl:hidden">
            <div className="absolute top-3 right-3">
                <IconButton label="Close skill details" icon={<X />} size="sm" onClick={onClose} />
            </div>
            <SkillDetails skill={skill} headingLevel={2} />
        </Card>
    );
}
