import { type Experience } from "@/entities/experience";

import { STORE_LINKS } from "../projects/links";

export const experience: Experience[] = [
    {
        id: "tyllo",
        company: "Tyllo",
        role: "Mobile Developer",
        period: { start: "2023-07", end: null },
        industry: "Digital media",
        summary:
            "Developing white-label mobile apps for leading Balkan media brands (N1, Nova, SportKlub, Forbes Adria) on iOS, Android and Huawei, for phone and tablet, used by millions of readers.",
        highlights: [
            {
                title: "Cumulus (N1, Nova, SportKlub)",
                description:
                    "One React Native + TypeScript codebase that ships five branded news and sports apps from a shared core. Screens are built at runtime from CMS content blocks, with real-time live blogs, video with ads, TV program, match center, comments, push notifications and per-page branding.",
            },
            {
                title: "Forbes Adria",
                description:
                    "Business news apps for five markets (RS, HR, BA, SI, ME) from one codebase, with CMS-driven layouts, search, newsletter, interactive charts, video and audio, and per-market localization.",
            },
            {
                title: "CI/CD pipelines",
                description:
                    "Jenkins and Fastlane automation that builds every brand and releases to Firebase App Distribution, TestFlight, Google Play and Huawei AppGallery, including versioning, store review submission and crash-symbol upload. Web portals are deployed to Kubernetes with blue/green deployment.",
            },
            {
                title: "Automated testing",
                description:
                    "Appium (Java, TestNG) end-to-end UI and API tests for all apps on Android and iOS with ReportPortal reporting, plus Jest unit and snapshot tests behind SonarQube quality gates and AI code review on every pull request.",
            },
            {
                title: "Libraries",
                description:
                    "Internal React Native native modules shared across all apps: ad banner with targeting, video player with Google IMA ads and audio player.",
            },
        ],
        technologies: [
            "React Native",
            "TypeScript",
            "Redux Toolkit",
            "RTK Query",
            "iOS",
            "Android",
            "Huawei (HMS / AppGallery)",
            "Jenkins (Groovy)",
            "Fastlane",
            "Appium (Java, TestNG)",
            "Jest",
            "SonarQube",
            "Google IMA",
        ],
        projectIds: ["n1", "nova", "sportklub", "forbes-adria"],
        links: STORE_LINKS,
    },
    {
        id: "tenfore",
        company: "TenFore",
        role: "Frontend Developer",
        employment: "Part-time",
        period: { start: "2023-09", end: "2024-06" },
        industry: "Licensed payment & e-money institution",
        location: "Belgrade",
        summary:
            "Developed and maintained a React + TypeScript back-office platform (v2) used by operations, finance and compliance teams to manage money-transfer, settlement, pricing and risk workflows.",
        responsibilities: [
            "Owned the Settlement module on the frontend: settlement settings and configurations, due-date and amount parameters, currency and netting settings, plus import and management of international money-transfer partner settlement and activity files and code books.",
            "Built the feature data layer with React Query: typed custom hooks for queries and mutations, a caching strategy, centralized server-error handling and success notifications.",
            "Implemented complex validated forms and filterable data views with React Hook Form and MUI: reusable form inputs, date-range filters, create/edit flows with form ↔ DTO mapping.",
            "Integrated with Java/Spring REST microservices through an auto-generated, fully typed TypeScript API client shared across apps.",
            "Worked in a feature-based monorepo (back-office, customer-facing web apps, shared libraries) using dependency injection via React Context, path aliases and i18n (multi-language UI).",
            "Contributed to other financial domains: payment orders, compliance, risk, pricing and transactions.",
        ],
        technologies: ["React", "TypeScript", "React Query", "React Hook Form", "MUI", "i18next", "REST APIs"],
        projectIds: ["tenfore-back-office"],
    },
    {
        id: "art-of-dev",
        company: "ART OF DEV",
        role: "Frontend Developer",
        employment: "Intern",
        period: { start: "2022-09", end: "2023-06" },
        industry: "Software development",
        summary:
            "Worked on a web-based historical data archiving platform for a Serbian scientific institute, focused on organizing, managing and accessing historical research data.",
        responsibilities: [
            "Developed two separate frontend implementations using Vanilla JavaScript and React.",
            "Covered the overall UI development, page structure, interactive elements and dynamic content presentation.",
            "Focused on responsive design, reusable components, intuitive navigation and maintainable frontend architecture.",
        ],
        technologies: ["JavaScript", "React", "HTML5 / CSS3"],
        projectIds: ["ies-archive"],
        links: [{ label: "ies.rs", url: "https://ies.rs/sr/pocetna/" }],
    },
];
