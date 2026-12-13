import { Link } from "react-router";

import { ROUTES } from "@/shared/constants/routes";

export function NotFoundPage() {
    return (
        <section className="m-auto max-w-md p-8 text-center" aria-labelledby="not-found-title">
            <p className="font-mono text-sm text-fg-muted">404 · file not found</p>
            <h1 id="not-found-title" className="mt-2 text-2xl font-semibold">
                This page does not exist
            </h1>
            <p className="mt-3 text-fg-secondary">The file you are looking for is not part of this workspace.</p>
            <Link to={ROUTES.home} className="mt-6 inline-block text-cyan underline-offset-4 hover:underline">
                Back to README.md
            </Link>
        </section>
    );
}
