import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { images } from "@/lib/images";

const pillars = [
  {
    title: "Academics",
    body: "Core ZIMSEC subjects taught in small classes, with extra support periods for learners who need them and enrichment for those ready to go further.",
  },
  {
    title: "Character",
    body: "Weekly life-skills and guidance lessons, a student leadership council, and a clear code of conduct that students help enforce themselves.",
  },
  {
    title: "Co-Curricular",
    body: "Sport, music, debate, and clubs every learner is encouraged to join — because growth happens outside the classroom too.",
  },
] as const;

export function CurriculumPillars() {
  return (
    <Section tone="tint" containerClassName="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
      <Reveal className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[4/3] lg:aspect-[4/5]">
        <ParallaxImage
          src={images.teacherLecturing.src}
          alt={images.teacherLecturing.alt}
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </Reveal>
      <Reveal delay={0.15} className="flex flex-col gap-10">
        <SectionHeading eyebrow="Curriculum Pillars" title="More than" accent="exam results" />
        <ol className="flex flex-col">
          {pillars.map((pillar, index) => (
            <li
              key={pillar.title}
              className="group flex gap-6 border-t border-border py-6 last:border-b"
            >
              <span className="pt-1 font-display text-sm text-muted-foreground italic tabular-nums">
                0{index + 1}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl tracking-tight text-foreground transition-transform duration-500 ease-out group-hover:translate-x-1">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
