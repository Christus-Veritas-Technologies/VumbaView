import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";

const leaders = [
  { name: "Mr. Chimahi", title: "Head of School" },
  { name: "Mr. Farai Mutasa", title: "Deputy Head — Academics" },
  { name: "Mrs. Ruvimbo Sithole", title: "Head of Sixth Form" },
  { name: "Mr. Blessing Nyathi", title: "Head of Pastoral Care" },
] as const;

// No individual staff headshots exist yet, so leaders are shown with an
// initials badge rather than a photo — the real photos we have are candid
// group shots of students and would misrepresent a specific named staff
// member if used as a portrait. Swap in real headshots here once available.
function initials(name: string) {
  return name
    .replace(/^(Mrs\.|Mr\.|Ms\.|Dr\.)\s*/i, "")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function LeadershipHighlight() {
  return (
    <Section tone="tint" containerClassName="flex flex-col gap-14">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Our Leadership"
          title="The team behind"
          accent="every VumbaView learner"
        />
      </Reveal>
      <StaggerGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {leaders.map((leader) => (
          <StaggerItem
            key={leader.name}
            className="group flex flex-col items-center gap-5 rounded-3xl border border-border bg-card px-6 py-10 text-center transition-transform duration-500 ease-out hover:-translate-y-1.5"
          >
            <div className="relative flex size-24 items-center justify-center rounded-full bg-deep font-display text-3xl text-deep-foreground italic">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full ring-1 ring-accent/0 ring-offset-4 ring-offset-card transition-all duration-500 group-hover:ring-accent"
              />
              {initials(leader.name)}
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-xl tracking-tight text-foreground">{leader.name}</h3>
              <p className="text-sm text-muted-foreground">{leader.title}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
