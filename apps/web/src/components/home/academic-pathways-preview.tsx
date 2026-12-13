import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { ArrowBadge, pill } from "@/components/marketing/pill";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { academicLevels } from "@/lib/site-config";
import { Button } from "@vva/ui/components/button";
import { cn } from "@vva/ui/lib/utils";
import { Baby, BookOpen, GraduationCap, Pencil } from "lucide-react";
import Link from "next/link";

const icons = [Baby, Pencil, BookOpen, GraduationCap];

export function AcademicPathwaysPreview() {
  return (
    <Section tone="tint" containerClassName="flex flex-col gap-14">
      <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Academic Pathways"
          title="ECD to A-Level,"
          accent="one ZIMSEC result"
        />
        <Button render={<Link href="/academics" />} className={cn(pill.base, pill.deep, pill.withBadge, "shrink-0")}>
          Explore Academics
          <ArrowBadge tone="deep" />
        </Button>
      </Reveal>

      <StaggerGroup className="relative grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {academicLevels.map((level, index) => {
          const Icon = icons[index];
          const [stageName, stageRange] = level.stage.split(" — ");
          return (
            <StaggerItem
              key={level.stage}
              className="group relative flex flex-col gap-6 overflow-hidden rounded-3xl border border-border bg-card p-7 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-40px] hover:shadow-deep/60"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl tracking-tight text-primary/25 italic dark:text-accent/40">
                  0{index + 1}
                </span>
                <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary transition-colors duration-500 group-hover:bg-deep group-hover:text-deep-foreground dark:text-accent">
                  {Icon ? <Icon className="size-5" aria-hidden="true" /> : null}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground">
                  {stageName}
                </h3>
                {stageRange ? (
                  <p className="text-sm font-medium text-foreground/70">{stageRange}</p>
                ) : null}
                <p className="w-fit rounded-full bg-accent/15 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.15em] text-accent-foreground uppercase dark:text-accent">
                  {level.ageRange}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{level.description}</p>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </Section>
  );
}
