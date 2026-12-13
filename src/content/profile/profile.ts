export const profile = {
    name: "Stefan Mladenovic",
    title: "Frontend & Mobile Developer",
    headline: "React · React Native · TypeScript",
    intro: "I build white-label React Native apps for top Balkan media brands used by millions, and previously built React back-office tools for a licensed fintech company.",
    summary: [
        "Frontend & Mobile Developer with 4+ years of experience in React and React Native.",
        "I build white-label React Native + TypeScript apps for top Balkan media brands (N1, Nova, SportKlub, Forbes Adria) used by millions, and previously built React back-office tools for a licensed fintech company.",
        "Focused on scalable architecture, cross-platform code sharing, testing and CI/CD, and eager to keep growing in the React and React Native ecosystem.",
    ],
    focusAreas: [
        { id: "mobile", title: "Mobile Development", technologies: ["React Native", "Expo", "iOS", "Android"] },
        { id: "web", title: "Web Development", technologies: ["React", "TypeScript", "Next.js"] },
        { id: "delivery", title: "Quality & Delivery", technologies: ["Testing", "CI/CD", "Architecture"] },
    ],
    email: "stefanm355@gmail.com",
} as const;

export interface AboutSection {
    id: string;
    title: string;
    paragraphs: string[];
}

export const aboutSections: AboutSection[] = [
    {
        id: "background",
        title: "Professional background",
        paragraphs: [
            "I started as a frontend intern at ART OF DEV (Feb 2023 – Jul 2023), working on a historical data archiving platform for a Serbian scientific institute, with two frontend implementations in Vanilla JavaScript and React.",
            "Since August 2023 I have been a Mobile Developer at Tyllo. From September 2023 to June 2024 I also worked part-time as a Frontend Developer at TenFore, a licensed payment and e-money institution in Belgrade.",
        ],
    },
    {
        id: "mobile",
        title: "Mobile development",
        paragraphs: [
            "At Tyllo I develop white-label apps for N1, Nova, SportKlub and Forbes Adria on iOS, Android and Huawei, for phone and tablet. Cumulus is one React Native + TypeScript codebase that ships five branded news and sports apps, with screens built at runtime from CMS content blocks. Forbes Adria serves five markets from one codebase.",
        ],
    },
    {
        id: "web",
        title: "Web development",
        paragraphs: [
            "At TenFore I worked on a React + TypeScript back-office platform used by operations, finance and compliance teams. I owned the Settlement module on the frontend and built its data layer with React Query, forms with React Hook Form and MUI, and integration with Java/Spring microservices through a typed API client.",
        ],
    },
    {
        id: "delivery",
        title: "Quality and delivery",
        paragraphs: [
            "I care about how software gets shipped: Jenkins and Fastlane pipelines that release every brand to Firebase App Distribution, TestFlight, Google Play and AppGallery, Appium end-to-end tests on Android and iOS, and Jest tests behind SonarQube quality gates.",
        ],
    },
    {
        id: "product",
        title: "Product work",
        paragraphs: [
            "3P — Plan · Pay · Places is my offline-first app for group travel, built with Expo, PowerSync and Supabase. It is where I own everything end to end: product scope, architecture decisions documented as ADRs, testing and CI.",
        ],
    },
    {
        id: "learning",
        title: "Continuous learning",
        paragraphs: [
            "My graduation thesis was a full-stack app that generates personalized running programs. I keep building small projects from scratch to understand how things work under the hood, and this portfolio is built and tested like a production project.",
        ],
    },
];
