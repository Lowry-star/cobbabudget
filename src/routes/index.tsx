import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, PiggyBank, Receipt, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/budget/Logo";
import { useSession } from "@/hooks/use-session";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Payday — Give every part of your salary a job" },
      {
        name: "description",
        content:
          "A simple salary budget planner. Split your pay into needs, wants and savings, log spending, and see what's left.",
      },
      { property: "og:title", content: "Payday — Give every part of your salary a job" },
      {
        property: "og:description",
        content: "Split your salary into needs, wants and savings, log spending, and see what's left.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const SAMPLE = [
  { label: "Needs", pct: 50, amount: "2,500", tone: "bg-needs" },
  { label: "Wants", pct: 30, amount: "1,500", tone: "bg-wants" },
  { label: "Savings", pct: 20, amount: "1,000", tone: "bg-savings" },
];

function Landing() {
  const { session } = useSession();

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <Logo />
        {session ? (
          <Button asChild variant="ink">
            <Link to="/budget">Open my budget</Link>
          </Button>
        ) : (
          <Button asChild variant="ghost">
            <Link to="/auth">Sign in</Link>
          </Button>
        )}
      </header>

      <main className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-8 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
        <section className="animate-rise">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-accent" /> Salary budgeting, made plain
          </p>
          <h1 className="text-5xl font-semibold leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">
            Give every part of your salary a <em className="text-primary">job</em>.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Enter your take-home pay, split it the way that works for you, and log spending as it
            happens. Payday shows exactly what's left — before the month runs out.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" variant="ink">
              <Link to="/budget">
                Start budgeting <ArrowRight />
              </Link>
            </Button>
            <span className="text-sm text-muted-foreground">Free · Works on any device</span>
          </div>
        </section>

        <section
          className="animate-rise rounded-3xl bg-ink p-7 text-ink-foreground shadow-lift [animation-delay:150ms]"
          aria-label="Example budget"
        >
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-ink-muted">Take-home salary · November</span>
            <span className="rounded-full bg-ink-line px-2.5 py-0.5 text-xs">50 / 30 / 20</span>
          </div>
          <p className="figure mt-2 text-5xl font-semibold">5,000.00</p>

          <div className="mt-7 flex h-3 overflow-hidden rounded-full bg-ink-line">
            {SAMPLE.map((s, i) => (
              <span
                key={s.label}
                className={`${s.tone} animate-grow h-full`}
                style={{ width: `${s.pct}%`, animationDelay: `${300 + i * 120}ms` }}
              />
            ))}
          </div>

          <ul className="mt-6 divide-y divide-ink-line">
            {SAMPLE.map((s) => (
              <li key={s.label} className="flex items-center justify-between py-3.5">
                <span className="flex items-center gap-3">
                  <span className={`size-2.5 rounded-full ${s.tone}`} />
                  {s.label}
                  <span className="text-xs text-ink-muted">{s.pct}%</span>
                </span>
                <span className="figure">{s.amount}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 rounded-2xl bg-ink-line/60 p-4">
            <div className="flex justify-between text-sm">
              <span className="text-ink-muted">Left to spend</span>
              <span className="figure font-semibold text-accent">3,180.00</span>
            </div>
          </div>
        </section>
      </main>

      <section className="border-t bg-card/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:grid-cols-3">
          {[
            {
              icon: SlidersHorizontal,
              title: "Split your pay",
              body: "Use 50/30/20 or another rule, then fine-tune each line.",
            },
            {
              icon: Receipt,
              title: "Log as you spend",
              body: "Add an expense in seconds and watch each category fill up.",
            },
            {
              icon: PiggyBank,
              title: "Carry it forward",
              body: "Start next month from this month's plan in one tap.",
            },
          ].map((f) => (
            <div key={f.title}>
              <f.icon className="size-5 text-primary" />
              <h2 className="mt-3 text-xl font-semibold">{f.title}</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
