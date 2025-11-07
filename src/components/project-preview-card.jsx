import Image from "next/image";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  TypographyH2,
  TypographyLead,
  TypographyMuted,
} from "@/components/ui/typography";

const projects = [
  {
    title: "Atlas Banking Dashboard",
    desc: "Reimagined a banking back office with live compliance scores and AI assisted workflows.",
    focus: "Design systems & data visualization",
    img: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
    link: "/projects/atlas-dashboard",
  },
  {
    title: "Northstar Travel OS",
    desc: "Responsive itinerary builder that syncs with field researchers in low-connectivity regions.",
    focus: "Offline-first UX and research ops",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    link: "/projects/northstar",
  },
  {
    title: "Pulse Health Kit",
    desc: "System of wearable insights and patient-friendly reports for remote cardiac care.",
    focus: "Hardware collaboration & accessibility",
    img: "https://placehold.co/1200x800/png",
    link: "/projects/pulse-health",
  },
  {
    title: "Nova Learning Studio",
    desc: "A storytelling toolkit that helps teachers turn curriculum into cinematic walkthroughs.",
    focus: "Creative tooling & motion",
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    link: "/projects/nova",
  },
];

export function ProjectPreviewCard({ count = 3 }) {
  const previewItems = projects.slice(0, count);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mb-10 space-y-3">
        <TypographyH2 id="projects-heading">
          Projects in the pipeline
        </TypographyH2>
        <TypographyLead>
          A rotating look at the case studies I&apos;m ready to unpack with your
          team. Each one balances research, craft, and measurable outcomes.
        </TypographyLead>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {previewItems.map((project) => (
          <Card key={project.title} className="h-full">
            <CardHeader className="gap-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/60">
                <Skeleton
                  aria-hidden
                  className="absolute inset-0 h-full w-full"
                />
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 30vw"
                />
              </div>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.desc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <TypographyMuted className="text-xs uppercase tracking-wide">
                Focus
              </TypographyMuted>
              <p className="text-sm text-foreground">{project.focus}</p>
            </CardContent>
            <CardFooter>
              <Button variant="ghost" className="px-0 font-semibold" asChild>
                <Link href={project.link}>Open case study →</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
