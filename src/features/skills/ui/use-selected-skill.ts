import { useSearchParams } from "react-router";

import { skills } from "@/content/skills/skills";
import { findSkill, type Skill } from "@/entities/skill";

export function useSelectedSkill(): [Skill | undefined, (id: string | null) => void] {
    const [params, setParams] = useSearchParams();
    const id = params.get("skill");
    const skill = id ? findSkill(skills, id) : undefined;

    const select = (next: string | null) => {
        setParams(
            (prev) => {
                const p = new URLSearchParams(prev);
                if (next) p.set("skill", next);
                else p.delete("skill");
                return p;
            },
            { replace: true }
        );
    };

    return [skill, select];
}
