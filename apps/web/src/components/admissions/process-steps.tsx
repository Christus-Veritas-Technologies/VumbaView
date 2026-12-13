import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { FileText, MessagesSquare, Search, UserCheck } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Submit Your Inquiry",
    body: "Complete the admissions inquiry form below with your child's details and the level you're applying for.",
  },
  {
    icon: MessagesSquare,
    title: "Admissions Call",
    body: "Our admissions team contacts you within 3 working days to discuss your child's needs and answer questions.",
  },
  {
    icon: Search,
    title: "Assessment & Tour",
    body: "Your child sits a short placement assessment and your family is invited for a guided campus tour.",
  },
  {
    icon: UserCheck,
    title: "Offer & Enrollment",
    body: "Successful applicants receive an offer letter and enrollment pack, with a deposit to confirm the place.",
  },
] as const;

export function ProcessSteps() {
  return (
    <Section containerClassName="flex flex-col gap-14">
      <Reveal>
        <SectionHeading eyebrow="How It Works" title="Four steps to" accent="joining VumbaView" />
      </Reveal>
      <StaggerGroup className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {/* Thin rail joining the step numbers on wide screens. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
        />
        {steps.map((step, index) => (
          <StaggerItem key={step.title} className="group relative flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <span className="relative flex size-14 shrink-0 items-center justify-center rounded-full bg-deep font-display text-xl text-deep-foreground italic ring-8 ring-background transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:rotate-[-6deg]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <step.icon
                className="size-5 text-muted-foreground transition-colors duration-300 group-hover:text-primary dark:group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-xl text-foreground">
                <span className="sr-only">Step {index + 1}: </span>
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
