import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Check } from "lucide-react";

const requirements = [
  "Completed admissions inquiry form",
  "Certified copy of birth certificate",
  "Most recent school report (if transferring)",
  "Two passport-size photographs",
  "Non-refundable assessment fee",
] as const;

const dates = [
  { label: "Term 1 Applications Open", value: "1 September" },
  { label: "Term 1 Applications Close", value: "30 November" },
  { label: "Assessments & Tours", value: "Ongoing, by appointment" },
  { label: "Term 1 Begins", value: "Second week of January" },
] as const;

export function RequirementsDates() {
  return (
    <Section tone="tint" containerClassName="flex flex-col gap-14">
      <Reveal>
        <SectionHeading
          eyebrow="Requirements & Key Dates"
          title="What you'll need,"
          accent="and when to apply"
        />
      </Reveal>
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="flex flex-col gap-6 rounded-3xl bg-card p-8 sm:p-10">
          <h3 className="font-display text-2xl text-foreground">Required Documents</h3>
          <ul className="flex flex-col">
            {requirements.map((item) => (
              <li
                key={item}
                className="flex items-center gap-4 border-b border-border py-3.5 text-sm text-muted-foreground last:border-b-0"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-accent/15 dark:text-accent">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal
          delay={0.12}
          className="flex flex-col gap-6 rounded-3xl bg-deep p-8 text-deep-foreground sm:p-10"
        >
          <h3 className="font-display text-2xl">Key Dates</h3>
          <dl className="flex flex-col">
            {dates.map((item) => (
              <div
                key={item.label}
                className="group flex flex-col gap-1 border-b border-white/10 py-4 last:border-b-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <dt className="text-sm text-white/70">{item.label}</dt>
                <dd className="font-display text-lg text-accent italic transition-transform duration-300 sm:group-hover:-translate-x-1">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
