import { createFileRoute, redirect } from "@tanstack/react-router";

/** Gatherings removed — permanently redirect so search engines drop the URL. */
export const Route = createFileRoute("/gatherings")({
  beforeLoad: () => {
    throw redirect({
      to: "/",
      statusCode: 301,
    });
  },
});
