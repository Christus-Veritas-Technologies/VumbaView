import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { academicLevels } from "@/lib/site-config";
import { Baby, BookOpen, GraduationCap, Pencil } from "lucide-react";

const icons = [Baby, Pencil, BookOpen, GraduationCap];

export function PathwayCards() {
  return (
    <Section containerClassName="flex flex-col gap-14">
      <Reveal>
        <SectionHeading
          eyebrow="Curriculum Pathway"
          title="ECD to A-Level,"
          accent="one continuous standard"
          description="Play-based ECD, a structured primary, O-Level foundations, and A-Level specialisation — one ZIMSEC pathway, with weekly assessment so no learner drifts off track."
        />
      </Reveal>
      <StaggerGroup className="flex flex-col border-t border-border">
        {academicLevels.map((level, index) => {
          const Icon = icons[index];
          return (
            <StaggerItem
              key={level.stage}
              className="group grid gap-4 border-b border-border py-8 transition-colors duration-500 sm:grid-cols-[5rem_1fr] lg:grid-cols-[6rem_1.1fr_1fr_auto] lg:items-center lg:gap-10"
            >
              <span className="font-display text-5xl tracking-tight text-primary/25 italic transition-colors duration-500 group-hover:text-accent dark:text-accent/40">
                0{index + 1}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl leading-tight tracking-tight text-foreground sm:text-3xl">
                  {level.stage}
                </h3>
                <p className="text-[0.7rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                  {level.ageRange}
                </p>
              </div>
              <p className="text-base leading-relaxed text-muted-foreground sm:col-start-2 lg:col-start-auto">
                {level.description}
              </p>
              <span className="hidden size-14 items-center justify-center rounded-full border border-border text-primary transition-all duration-500 group-hover:rotate-[-10deg] group-hover:border-deep group-hover:bg-deep group-hover:text-deep-foreground lg:flex dark:text-accent">
                {Icon ? <Icon className="size-5" aria-hidden="true" /> : null}
              </span>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </Section>
  );
}
