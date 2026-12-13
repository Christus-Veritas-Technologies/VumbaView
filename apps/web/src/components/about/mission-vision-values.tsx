import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { Compass, HeartHandshake, ShieldCheck, Target } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Academic Excellence",
    body: "We set high expectations in every subject and support each learner with the attention to reach them, at every stage from ECD to A-Level.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    body: "We teach students to do the right thing when no one is watching — in the classroom, on the sports field, and at home.",
  },
  {
    icon: HeartHandshake,
    title: "Community",
    body: "VumbaView is a close-knit family of students, parents, and staff who look out for one another, term after term.",
  },
  {
    icon: Compass,
    title: "Resilience",
    body: "Setbacks are part of every ZIMSEC journey. We teach our students to absorb a poor result, diagnose what went wrong, and come back stronger the next term.",
  },
] as const;

export function MissionVisionValues() {
  return (
    <Section tone="tint" containerClassName="flex flex-col gap-14">
      <Reveal>
        <SectionHeading
          eyebrow="Mission, Vision & Values"
          title="What we stand for,"
          accent="in and out of the classroom"
        />
      </Reveal>
      <StaggerGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((value, index) => (
          <StaggerItem
            key={value.title}
            className="group flex flex-col gap-10 rounded-3xl border border-border bg-card p-7 transition-[transform,background-color,color] duration-500 ease-out hover:-translate-y-1.5 hover:bg-deep hover:text-deep-foreground"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary transition-colors duration-500 group-hover:bg-accent group-hover:text-accent-foreground dark:text-accent">
                <value.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="font-display text-sm text-muted-foreground italic transition-colors duration-500 group-hover:text-white/60">
                0{index + 1}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="font-display text-2xl tracking-tight">{value.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-white/75">
                {value.body}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
