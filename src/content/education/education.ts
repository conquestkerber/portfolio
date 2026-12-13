import { type Education, type Language } from "@/entities/education";

export const education: Education[] = [
    {
        id: "electronic-engineering-nis",
        institution: "University of Niš – Faculty of Electronic Engineering",
        qualification: "Graduated",
        location: "Niš, Serbia",
        focus: "Computing Science and Informatics",
        projectIds: ["world-around-us", "car-insurance", "hospital-system"],
    },
    {
        id: "gymnasium-krusevac",
        institution: "Gymnasium in Kruševac",
        qualification: "Informatics Track",
        location: "Kruševac, Serbia",
        projectIds: [],
    },
];

export const languages: Language[] = [
    { id: "serbian", name: "Serbian", level: "Native" },
    { id: "english", name: "English", level: "Professional working proficiency" },
];
