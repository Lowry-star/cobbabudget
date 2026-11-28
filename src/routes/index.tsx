import { createFileRoute, redirect } from "@tanstack/react-router";

// Open the usable budget immediately; its parent gate handles signed-out visitors.
export const Route = createFileRoute("/")({
  ssr: false,
  beforeLoad: () => { throw redirect({ to: "/budget" }); },
  head: () => ({
    meta: [
      { title: "Payday — Salary budget planner" },
      { name: "description", content: "Plan your salary into needs, wants and savings, track expenses, and see what's left." },
      { property: "og:title", content: "Payday — Salary budget planner" },
      { property: "og:description", content: "Plan your salary, track expenses, and see what's left." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => null,
});
