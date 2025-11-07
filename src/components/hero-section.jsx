import Link from "next/link";
import Image from "next/image";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  TypographyH1,
  TypographyLead,
  TypographyMuted,
} from "@/components/ui/typography";

const metrics = [
  { label: "Years Designing", value: "5+" },
  { label: "Projects Shipped", value: "28" },
  { label: "Interfaces Audited", value: "120+" },
];

const highlights = [
  "Design systems & accessibility",
  "Full-stack experiments",
  "Story-driven presentations",
];

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <Card className="overflow-hidden border-none bg-gradient-to-br from-slate-50 via-white to-slate-100 shadow-xl dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <CardHeader className="gap-6 px-8 pt-10">
          <span className="inline-flex w-max items-center rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Portfolio · 2025
          </span>
          <CardTitle>
            <TypographyH1 id="hero-heading" className="text-balance">
              Hi, I&apos;m Cheng. I craft delightful product stories for the
              web.
            </TypographyH1>
          </CardTitle>
          <CardDescription>
            <TypographyLead>
              Product designer turned creative technologist focused on fusing
              motion, systems thinking, and inclusive research to build
              trustworthy experiences.
            </TypographyLead>
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-10 px-8 pb-10 lg:flex-row lg:items-center">
          <div className="flex-1 space-y-6">
            <ul className="flex flex-wrap gap-3 text-sm font-medium text-muted-foreground">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border/80 px-4 py-1 text-xs uppercase tracking-wide"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link href="/resume">View Resume</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="#projects">Explore Projects</Link>
              </Button>
            </div>
            <dl className="grid grid-cols-1 gap-6 border-t border-dashed border-border/70 pt-6 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    {metric.label}
                  </dt>
                  <dd className="text-3xl font-semibold text-foreground">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-1 justify-center lg:justify-end">
            <div className="relative h-64 w-64 overflow-hidden rounded-3xl border border-white/40 bg-gradient-to-br from-slate-100 to-slate-200 shadow-2xl dark:from-slate-800 dark:to-slate-900">
              <Image
                src="/profile.svg"
                alt="Abstract illustration representing Cheng"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 16rem, 20rem"
              />
            </div>
          </div>
        </CardContent>
      </Card>
      <TypographyMuted className="mt-4 text-center text-xs">
        Currently open for short-term freelance collaborations and speaking
        engagements.
      </TypographyMuted>
    </section>
  );
}
