import { createFileRoute, redirect } from "@tanstack/react-router";

/** Spec 52 — Where to Begin moved to /what-matters-most. */
export const Route = createFileRoute("/practices/where-to-begin")({
  beforeLoad: () => {
    throw redirect({
      to: "/what-matters-most",
      statusCode: 301,
    });
  },
});
