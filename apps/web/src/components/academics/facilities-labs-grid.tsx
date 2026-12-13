import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { Atom, Dumbbell, Laptop, Library, Microscope, Palette } from "lucide-react";

const facilities = [
  { icon: Microscope, label: "Science Laboratories" },
  { icon: Laptop, label: "Computer Lab" },
  { icon: Library, label: "Resource Library" },
  { icon: Dumbbell, label: "Sports Fields & Courts" },
  { icon: Palette, label: "Art & Music Rooms" },
  { icon: Atom, label: "STEM Workshop" },
] as const;

export function FacilitiesLabsGrid() {
  return (
    <Section containerClassName="flex flex-col gap-14">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Facilities"
          title="Spaces that support"
          accent="every subject"
        />
      </Reveal>
      <StaggerGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {facilities.map((facility) => (
          <StaggerItem
            key={facility.label}
            className="group flex items-center justify-between gap-4 rounded-3xl border border-border bg-card p-6 transition-[background-color,color,border-color] duration-500 hover:border-deep hover:bg-deep hover:text-deep-foreground"
          >
            <span className="font-display text-xl tracking-tight">{facility.label}</span>
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-all duration-500 group-hover:rotate-[-10deg] group-hover:bg-accent group-hover:text-accent-foreground dark:text-accent">
              <facility.icon className="size-5" aria-hidden="true" />
            </span>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
