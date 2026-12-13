import { type CaseStudy, type Project } from "@/entities/project";

import { STORE_LINKS } from "./links";

const CLIENT_WORK_NOTE =
    "Client work: described at the level of architecture and responsibilities. No proprietary code, internal endpoints or confidential data are published.";

const deliveryCaseStudies: CaseStudy[] = [
    {
        id: "ci-cd",
        title: "CI/CD pipelines",
        summary: "Jenkins and Fastlane automation that builds every brand and releases it to all stores.",
        points: [
            "Release targets: Firebase App Distribution, TestFlight, Google Play and Huawei AppGallery.",
            "Versioning, store review submission and crash-symbol upload are part of the pipeline.",
            "Web portals are deployed to Kubernetes with blue/green deployment.",
        ],
    },
    {
        id: "automated-testing",
        title: "Automated testing",
        summary: "End-to-end, unit and snapshot tests behind quality gates on every pull request.",
        points: [
            "Appium (Java, TestNG) end-to-end UI and API tests on Android and iOS, reported in ReportPortal.",
            "Jest unit and snapshot tests behind SonarQube quality gates.",
            "AI code review on every pull request.",
        ],
    },
    {
        id: "native-libraries",
        title: "Shared native libraries",
        summary: "Internal React Native native modules shared across all apps.",
        points: ["Ad banner with targeting.", "Video player with Google IMA ads.", "Audio player."],
    },
];

const cumulusCaseStudies: CaseStudy[] = [
    {
        id: "cumulus-architecture",
        title: "Cumulus: one codebase, five apps",
        summary:
            "One React Native + TypeScript codebase ships five branded news and sports apps (N1, Nova, SportKlub) from a shared core.",
        points: [
            "Screens are built at runtime from CMS content blocks.",
            "Per-page branding on top of the shared core.",
            "iOS, Android and Huawei, for phone and tablet.",
        ],
    },
    {
        id: "cumulus-features",
        title: "Real-time content features",
        summary: "News and sports features used by millions of readers.",
        points: [
            "Real-time live blogs and comments.",
            "Video with ads and TV program.",
            "Match center for sports coverage.",
            "Push notifications.",
        ],
    },
    ...deliveryCaseStudies,
];

const cumulusTechnologies = ["React Native", "TypeScript", "iOS", "Android", "Huawei (HMS / AppGallery)"];

const cumulusApp = (id: string, title: string, monogram: string, summary: string): Project => ({
    id,
    title,
    category: "professional",
    status: "maintained",
    context: "Tyllo · Cumulus",
    summary,
    technologies: cumulusTechnologies,
    experienceId: "tyllo",
    accent: "news",
    monogram,
    overview: `${title} is one of five branded apps shipped from Cumulus, a shared React Native + TypeScript codebase developed at Tyllo for iOS, Android and Huawei, on phone and tablet.`,
    caseStudies: cumulusCaseStudies,
    links: STORE_LINKS,
    notes: [CLIENT_WORK_NOTE],
});

export const projects: Project[] = [
    {
        ...cumulusApp(
            "n1",
            "N1",
            "N1",
            "News app with real-time live blogs, video with ads, TV program, comments and push notifications."
        ),
        featuredTitle: "Cumulus — N1, Nova, SportKlub",
        featured: true,
    },
    cumulusApp("nova", "Nova", "NV", "News app built on the shared Cumulus core, with its own branding."),
    cumulusApp(
        "sportklub",
        "SportKlub",
        "SK",
        "Sports news app with match center, live blogs and video, built on the shared Cumulus core."
    ),
    {
        id: "forbes-adria",
        title: "Forbes Adria",
        category: "professional",
        status: "maintained",
        context: "Tyllo",
        summary: "Business news apps for five markets from one codebase.",
        technologies: ["React Native", "TypeScript", "iOS", "Android", "Huawei (HMS / AppGallery)"],
        experienceId: "tyllo",
        accent: "finance",
        monogram: "FA",
        featured: true,
        overview:
            "Business news apps for five markets (RS, HR, BA, SI, ME) built from one React Native codebase at Tyllo.",
        caseStudies: [
            {
                id: "forbes-markets",
                title: "Five markets, one codebase",
                summary: "Per-market localization on top of a shared app.",
                points: [
                    "CMS-driven layouts.",
                    "Search and newsletter.",
                    "Interactive charts, video and audio.",
                    "Per-market localization for RS, HR, BA, SI and ME.",
                ],
            },
            ...deliveryCaseStudies,
        ],
        links: STORE_LINKS,
        notes: [CLIENT_WORK_NOTE],
    },
    {
        id: "tenfore-back-office",
        title: "TenFore Back-office",
        featuredTitle: "TenFore — Fintech Back-office",
        category: "professional",
        status: "completed",
        context: "TenFore",
        summary: "React + TypeScript back-office for money-transfer, settlement, pricing and risk workflows.",
        technologies: ["React", "TypeScript", "React Query", "React Hook Form", "MUI", "i18next"],
        experienceId: "tenfore",
        accent: "finance",
        monogram: "T",
        featured: true,
        overview:
            "A back-office platform (v2) for a licensed payment and e-money institution, used by operations, finance and compliance teams.",
        role: "Frontend Developer (part-time), owner of the Settlement module on the frontend.",
        responsibilities: [
            "Settlement module: settings and configurations, due-date and amount parameters, currency and netting settings.",
            "Import and management of international money-transfer partner settlement and activity files and code books.",
            "Feature data layer with React Query: typed hooks, caching strategy, centralized error handling.",
            "Validated forms and filterable data views with React Hook Form and MUI.",
        ],
        architecture: {
            summary: "Feature-based monorepo with back-office, customer-facing web apps and shared libraries.",
            points: [
                "Dependency injection via React Context and path aliases.",
                "Auto-generated, fully typed TypeScript API client for Java/Spring REST microservices.",
                "Multi-language UI with i18n.",
            ],
        },
        notes: [CLIENT_WORK_NOTE],
    },
    {
        id: "ies-archive",
        title: "Historical Archive Platform",
        category: "professional",
        status: "completed",
        context: "ART OF DEV",
        summary: "Web platform for archiving historical research data for a Serbian scientific institute.",
        technologies: ["JavaScript", "React", "HTML5 / CSS3"],
        experienceId: "art-of-dev",
        accent: "archive",
        monogram: "HA",
        overview:
            "A web-based platform for organizing, managing and accessing historical research data, built during the ART OF DEV internship.",
        role: "Frontend Developer (intern).",
        responsibilities: [
            "Two separate frontend implementations, in Vanilla JavaScript and in React.",
            "UI development, page structure, interactive elements and dynamic content presentation.",
            "Responsive design, reusable components and intuitive navigation.",
        ],
        links: [{ label: "ies.rs", url: "https://ies.rs/sr/pocetna/" }],
    },
    {
        id: "3p-travel",
        title: "3P — Plan · Pay · Places",
        category: "personal",
        status: "in-development",
        context: "Personal product",
        summary: "Offline-first mobile app for group travel: trip planning, shared expenses and saved places.",
        technologies: ["React Native", "Expo", "TypeScript", "Expo Router", "PowerSync", "Supabase"],
        accent: "travel",
        monogram: "3P",
        featured: true,
        overview:
            "An offline-first mobile app for group travel. It brings trip planning, shared expense splitting and saved places together in one app instead of five.",
        role: "Sole developer: product, architecture, implementation and testing.",
        architecture: {
            summary:
                "Expo (SDK 57), React Native, TypeScript and Expo Router, with a feature-based architecture (features / infrastructure / shared UI) and a custom design system.",
            points: [
                "Offline-first data layer: PowerSync (local SQLite) and Supabase (PostgreSQL, Auth).",
                "Writes go to the local database first, are queued and sync automatically when the device reconnects.",
                "Theme tokens and reusable UI components.",
            ],
        },
        decisions: [
            {
                title: "Offline-first with PowerSync",
                description:
                    "Chosen after a proof-of-concept spike and documented in an ADR: travel often means poor connectivity.",
            },
            {
                title: "Permissions in three layers",
                description:
                    "Owner / member roles enforced by Supabase RLS policies and triggers, the local repository and the UI.",
            },
        ],
        features: [
            {
                title: "Trip management",
                status: "implemented",
                description: "Create, edit, archive, restore and soft delete.",
            },
            { title: "Role-based permissions (owner / member)", status: "implemented" },
            {
                title: "Sync error handling",
                status: "implemented",
                description:
                    "Failed uploads are classified as transient or permanent, rejected offline changes are shown to the user, and sign-out is blocked while unsynced data exists.",
            },
            {
                title: "PAY module",
                status: "planned",
                description: "Group and personal expenses with automatic debt calculation.",
            },
            { title: "PLACES map", status: "planned" },
            { title: "Join a trip via invite link or QR code", status: "planned" },
            { title: "Trip dashboard", status: "planned" },
        ],
        testing: [
            "130+ unit and component tests with Jest and React Native Testing Library.",
            "ESLint, Prettier and Husky pre-commit hooks.",
            "GitHub Actions CI: typecheck, lint, tests and coverage.",
        ],
        notes: ["In active development, not publicly released."],
    },
    {
        id: "jogging-app",
        title: "Jogging App",
        category: "personal",
        status: "completed",
        context: "Graduation thesis",
        summary: "Full-stack app that generates personalized running programs from VO2max, race distance and level.",
        technologies: ["React", "Node.js", "Express", "Sequelize", "MySQL"],
        accent: "neutral",
        monogram: "JA",
        overview:
            "A full-stack web app that generates personalized running training programs based on a runner's VO2max, target race distance and training level.",
        role: "Sole developer, graduation thesis.",
        responsibilities: [
            "React client with React Router (protected routes), Formik + Yup forms and dynamic multi-week program forms and tables.",
            "REST API with Node.js, Express and Sequelize (MySQL), with JWT authentication and bcrypt password hashing.",
            "Two roles: the admin creates reusable training templates and assigns custom programs; the user enters running data and exports the generated plan to Excel.",
        ],
    },
    {
        id: "developer-portfolio",
        title: "Developer Workspace",
        category: "personal",
        status: "in-development",
        context: "Personal project",
        summary: "This portfolio: an IDE-inspired React application built like a production project.",
        technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "Vitest", "Playwright"],
        accent: "neutral",
        monogram: "</>",
        overview:
            "The site you are using: a portfolio designed as a developer workspace inspired by Visual Studio Code, built and documented like a real product.",
        role: "Sole developer: design, architecture, implementation, testing and documentation.",
        architecture: {
            summary:
                "Layered React SPA (app → features → content → entities → shared) with boundaries enforced by ESLint.",
            points: [
                "All professional information lives in typed content modules with stable ids.",
                "The URL is the source of truth; Zustand holds workspace UI state (tabs, panels).",
                "Design tokens verified for WCAG AA contrast and accessible primitives (dialog, menu, tooltip, tree).",
                "Container queries adapt layouts to the editor width; drawers replace side panels on small screens.",
            ],
        },
        testing: [
            "Vitest + React Testing Library: unit, component and integration tests through the real router.",
            "Playwright end-to-end tests against the production build on desktop and mobile.",
            "axe-core accessibility checks on every page type.",
        ],
    },
    {
        id: "technical-exercises",
        title: "Technical Exercises",
        category: "personal",
        status: "completed",
        context: "Personal projects",
        summary: "Small projects built from scratch to learn how things work under the hood.",
        technologies: ["JavaScript", "React", "React Native", "Node.js", "Express", "Next.js"],
        accent: "neutral",
        monogram: "TE",
        overview:
            "Small projects built from scratch to learn how things work under the hood: DOM and state handling, routing, REST APIs and SSR.",
    },
    {
        id: "world-around-us",
        title: "World Around Us",
        category: "academic",
        status: "completed",
        context: "Faculty project",
        summary: "Educational Android app with short animated video lessons.",
        technologies: ["Android Studio", "Muvizu"],
        accent: "neutral",
        monogram: "WA",
        overview:
            "A mobile application developed in Android Studio. The lessons consisted of short, animated video materials created with Muvizu animation software.",
    },
    {
        id: "car-insurance",
        title: "Car Insurance",
        category: "academic",
        status: "completed",
        context: "Faculty project",
        summary: "System modelled with UCM and GRL, translated into UML, with a Java form.",
        technologies: ["Java", "UML", "UCM / GRL"],
        accent: "neutral",
        monogram: "CI",
        overview:
            "All relevant data was stored in a centralized database. The system was modelled with UCM and GRL diagrams, and the UCM model was translated into UML use case and sequence diagrams. The form used in the implementation, “Process Feedback”, was created in Java.",
    },
    {
        id: "hospital-system",
        title: "Small Hospital",
        category: "academic",
        status: "completed",
        context: "Faculty project",
        summary: "ER/EER/UML models converted to a relational model and implemented in SQL.",
        technologies: ["SQL", "ER / EER", "UML"],
        accent: "neutral",
        monogram: "SH",
        overview:
            "Conversion from ER/EER/UML models to a relational data model using SQL, followed by the design and implementation of a relational database based on the converted model.",
    },
];
