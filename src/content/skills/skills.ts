import { type ExperienceLevel, type Skill, type SkillCategory, type SkillCategoryId } from "@/entities/skill";

import { projects } from "../projects/projects";

export const skillCategories: SkillCategory[] = [
    { id: "frontend", title: "Frontend" },
    { id: "mobile", title: "Mobile" },
    { id: "state-data", title: "State & Data" },
    { id: "testing", title: "Testing & Quality" },
    { id: "ci-cd", title: "CI/CD & DevOps" },
    { id: "services", title: "SDKs & Services" },
    { id: "backend", title: "Backend & Databases" },
    { id: "fundamentals", title: "Fundamentals & Tools" },
];

export const coreSkillIds = ["react-native", "typescript", "react", "redux-toolkit", "expo"] as const;

const CUMULUS = ["n1", "nova", "sportklub"];
const TYLLO_APPS = [...CUMULUS, "forbes-adria"];
const PORTFOLIO = ["developer-portfolio"];

interface Evidence {
    jobs?: string[];
    projects?: string[];
    studied?: boolean;
    aliases?: string[];
    applied?: string[];
    id?: string;
}

const slug = (name: string) =>
    name
        .toLowerCase()
        .replace(/\(.*?\)/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

const levelOf = ({ jobs = [], projects: ids = [], studied }: Evidence): ExperienceLevel => {
    if (jobs.length > 0) return "professional";
    const categories = new Set(ids.map((id) => projects.find((p) => p.id === id)?.category));
    if (categories.has("personal")) return "personal";
    if (categories.has("academic") || studied) return "academic";
    return "learning";
};

const group = (category: SkillCategoryId, entries: [name: string, evidence: Evidence][]): Skill[] =>
    entries.map(([name, evidence]) => ({
        id: evidence.id ?? slug(name),
        name,
        category,
        experience: levelOf(evidence),
        projectIds: evidence.projects ?? [],
        experienceIds: evidence.jobs ?? [],
        ...(evidence.aliases ? { aliases: evidence.aliases } : {}),
        ...(evidence.applied ? { applied: evidence.applied } : {}),
    }));

export const skills: Skill[] = [
    ...group("frontend", [
        [
            "React",
            {
                jobs: ["tenfore", "art-of-dev"],
                projects: ["tenfore-back-office", "ies-archive", "jogging-app", "technical-exercises", ...PORTFOLIO],
                applied: ["Back-office platform for a licensed fintech company", "Historical data archiving platform"],
            },
        ],
        [
            "TypeScript",
            {
                jobs: ["tyllo", "tenfore"],
                projects: [...TYLLO_APPS, "tenfore-back-office", "3p-travel", ...PORTFOLIO],
                applied: ["White-label React Native apps", "Typed API client and React Query hooks"],
            },
        ],
        [
            "JavaScript",
            { jobs: ["art-of-dev"], projects: ["ies-archive", "technical-exercises"], aliases: ["Vanilla JS"] },
        ],
        ["HTML5 / CSS3", { jobs: ["art-of-dev"], projects: ["ies-archive"], aliases: ["HTML5", "CSS3"] }],
        ["Next.js", { projects: ["technical-exercises"] }],
        ["React Router", { projects: ["jogging-app", ...PORTFOLIO] }],
        ["MUI", { jobs: ["tenfore"], projects: ["tenfore-back-office"] }],
        ["React Hook Form", { jobs: ["tenfore"], projects: ["tenfore-back-office"] }],
        ["Formik", { projects: ["jogging-app"] }],
        ["i18next", { jobs: ["tenfore"], projects: ["tenfore-back-office"], aliases: ["i18n"] }],
        ["Tailwind CSS", { projects: PORTFOLIO }],
        ["Vite", { projects: PORTFOLIO }],
    ]),
    ...group("mobile", [
        [
            "React Native",
            {
                jobs: ["tyllo"],
                projects: [...TYLLO_APPS, "3p-travel", "technical-exercises"],
                applied: [
                    "Cumulus: one codebase shipping five branded apps",
                    "Forbes Adria apps for five markets",
                    "Internal native modules: ad banner, video and audio players",
                ],
            },
        ],
        ["Expo", { projects: ["3p-travel"] }],
        ["Expo Router", { projects: ["3p-travel"] }],
        ["React Navigation", { jobs: ["tyllo"] }],
        ["Reanimated", { jobs: ["tyllo"] }],
        ["iOS and Android", { id: "ios-android", jobs: ["tyllo"], projects: TYLLO_APPS, aliases: ["iOS", "Android"] }],
        ["Huawei (HMS / AppGallery)", { id: "huawei", jobs: ["tyllo"], projects: TYLLO_APPS }],
        ["Xcode", { jobs: ["tyllo"] }],
        ["Android Studio", { jobs: ["tyllo"], projects: ["world-around-us"] }],
        ["CocoaPods", { jobs: ["tyllo"] }],
    ]),
    ...group("state-data", [
        ["Redux Toolkit", { jobs: ["tyllo"], aliases: ["Redux"] }],
        ["RTK Query", { jobs: ["tyllo"] }],
        ["Redux Saga", { jobs: ["tyllo"] }],
        [
            "React Query",
            {
                jobs: ["tenfore"],
                projects: ["tenfore-back-office"],
                applied: ["Typed query and mutation hooks, caching strategy, centralized error handling"],
            },
        ],
        ["REST APIs", { jobs: ["tenfore"], projects: ["tenfore-back-office", "jogging-app"], aliases: ["REST API"] }],
        ["WebSockets", { jobs: ["tyllo"] }],
        [
            "PowerSync",
            {
                projects: ["3p-travel"],
                applied: ["Offline-first sync: local SQLite writes queued and synced on reconnect"],
            },
        ],
        ["Supabase", { projects: ["3p-travel"] }],
        ["Zustand", { projects: PORTFOLIO }],
    ]),
    ...group("testing", [
        ["Jest", { jobs: ["tyllo"], projects: ["3p-travel"] }],
        ["React Native Testing Library", { projects: ["3p-travel"] }],
        [
            "Appium (Java, TestNG)",
            {
                id: "appium",
                jobs: ["tyllo"],
                aliases: ["Appium"],
                applied: ["End-to-end UI and API tests for all apps on Android and iOS"],
            },
        ],
        ["Cypress", {}],
        ["ReportPortal", { jobs: ["tyllo"] }],
        ["SonarQube", { jobs: ["tyllo"] }],
        ["ESLint", { projects: ["3p-travel", ...PORTFOLIO] }],
        ["Prettier", { projects: ["3p-travel", ...PORTFOLIO] }],
        ["Husky", { projects: ["3p-travel", ...PORTFOLIO] }],
        ["Vitest", { projects: PORTFOLIO }],
        ["Playwright", { projects: PORTFOLIO }],
    ]),
    ...group("ci-cd", [
        [
            "Jenkins (Groovy)",
            {
                id: "jenkins",
                jobs: ["tyllo"],
                aliases: ["Jenkins"],
                applied: ["Pipelines that build every brand and release to four distribution channels"],
            },
        ],
        ["Fastlane", { jobs: ["tyllo"] }],
        ["GitHub Actions", { projects: ["3p-travel", ...PORTFOLIO] }],
        ["Docker", { jobs: ["tyllo"] }],
        ["Kubernetes", { jobs: ["tyllo"] }],
        ["Firebase App Distribution", { jobs: ["tyllo"] }],
    ]),
    ...group("services", [
        ["Firebase (Analytics, Crashlytics)", { id: "firebase", jobs: ["tyllo"], aliases: ["Firebase"] }],
        ["Sentry", { jobs: ["tyllo"] }],
        ["OneSignal", { jobs: ["tyllo"] }],
        ["OneTrust", { jobs: ["tyllo"] }],
        ["Google Mobile Ads", { jobs: ["tyllo"] }],
        ["Google IMA", { jobs: ["tyllo"] }],
        ["ConfigCat", { jobs: ["tyllo"] }],
        ["Keycloak", { jobs: ["tyllo"] }],
    ]),
    ...group("backend", [
        ["Node.js", { projects: ["jogging-app", "technical-exercises"] }],
        ["Express", { projects: ["jogging-app", "technical-exercises"] }],
        ["Sequelize", { projects: ["jogging-app"] }],
        ["MySQL", { projects: ["jogging-app"] }],
        ["PostgreSQL", { projects: ["3p-travel"] }],
        ["SQLite", { projects: ["3p-travel"] }],
        ["SQL", { projects: ["hospital-system"] }],
    ]),
    ...group("fundamentals", [
        ["Software design", { projects: ["car-insurance"], studied: true }],
        ["OOP", { projects: ["car-insurance"], studied: true }],
        ["Data structures", { studied: true }],
        ["Git", { jobs: ["tyllo", "tenfore"], projects: ["3p-travel", ...PORTFOLIO] }],
        ["Jira", { jobs: ["tyllo"] }],
        ["Monorepo", { jobs: ["tenfore"], projects: ["tenfore-back-office"] }],
        ["Java", { projects: ["car-insurance"] }],
        ["UML", { projects: ["car-insurance", "hospital-system"] }],
        ["UCM / GRL", { projects: ["car-insurance"] }],
        ["ER / EER", { projects: ["hospital-system"] }],
    ]),
];
