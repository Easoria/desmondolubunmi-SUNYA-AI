import { createFileRoute, redirect } from "@tanstack/react-router";

/** Individual gathering pages removed — permanently redirect. */
export const Route = createFileRoute("/gatherings/$slug")({
  beforeLoad: () => {
    throw redirect({
      to: "/",
      statusCode: 301,
    });
  },
});
