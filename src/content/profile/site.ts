export const siteConfig = {
    productName: "Stefan Mladenovic — Developer Workspace",
    brandName: "Stefan Mladenovic — Portfolio",
    shortName: "Stefan Mladenovic",
    url: "https://stefanmladenovic.dev",
    version: __APP_VERSION__,
    // To update the CV, replace public/documents/stefan-mladenovic-cv.pdf (same file name).
    cvPath: "/documents/stefan-mladenovic-cv.pdf",
    cvDownloadName: "Stefan_Mladenovic_CV.pdf",
    social: {
        github: null as string | null,
        linkedin: null as string | null,
    },
} as const;
