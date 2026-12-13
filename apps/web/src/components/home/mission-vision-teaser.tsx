import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { pill } from "@/components/marketing/pill";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { Button } from "@vva/ui/components/button";
import { cn } from "@vva/ui/lib/utils";
import Link from "next/link";

const pillars = [
  {
    title: "Our Mission",
    body: "To provide a rigorous, ZIMSEC-grounded education in a caring environment where every learner, from ECD to A-Level, is equipped to think clearly, act with integrity, and lead in their community.",
  },
  {
    title: "Our Vision",
    body: "To be Manicaland's most trusted school for academic results and character, sending confident graduates from Mutare into universities and workplaces across Zimbabwe and beyond.",
  },
] as const;

export function MissionVisionTeaser() {
  return (
    <Section containerClassName="flex flex-col gap-14">
      <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading eyebrow="Mission & Vision" title="What drives us," accent="every single day" />
        <Button render={<Link href="/about" />} variant="outline" className={cn(pill.base, pill.outline, "shrink-0")}>
          Read Our Full Story
        </Button>
      </Reveal>
      <StaggerGroup className="grid gap-3 md:grid-cols-2">
        {pillars.map((pillar, index) => (
          <StaggerItem
            key={pillar.title}
            className={cn(
              "group flex flex-col justify-between gap-16 rounded-3xl p-8 transition-transform duration-500 ease-out hover:-translate-y-1 sm:p-10",
              index === 0
                ? "border border-border bg-card"
                : "bg-deep text-deep-foreground dark:border dark:border-white/10",
            )}
          >
            <span
              className={cn(
                "font-display text-6xl tracking-tight italic",
                index === 0 ? "text-primary/25 dark:text-accent/40" : "text-accent/60",
              )}
            >
              0{index + 1}
            </span>
            <div className="flex flex-col gap-4">
              <h3 className="font-display text-3xl tracking-tight">{pillar.title}</h3>
              <p
                className={cn(
                  "max-w-md text-base leading-relaxed",
                  index === 0 ? "text-muted-foreground" : "text-white/75",
                )}
              >
                {pillar.body}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
