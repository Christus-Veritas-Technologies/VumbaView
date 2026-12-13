import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { CountUp } from "@/components/motion/count-up";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { studentPhotos } from "@/lib/images";
import { schoolFacts, siteConfig } from "@/lib/site-config";

export function HistorySnippet() {
  return (
    <Section tone="tint" containerClassName="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
      <Reveal className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[4/3] lg:aspect-[4/5]">
          <ParallaxImage
            src={studentPhotos[2]!.src}
            alt={studentPhotos[2]!.alt}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
        <div className="absolute -bottom-6 left-6 flex items-center gap-4 rounded-2xl border border-border bg-background/90 px-5 py-4 shadow-[0_20px_50px_-30px] shadow-deep/60 backdrop-blur-md sm:left-auto sm:-right-6">
          <span className="font-display text-4xl tracking-tight text-primary italic dark:text-accent">
            {schoolFacts.founded}
          </span>
          <span className="text-xs leading-snug text-muted-foreground">
            The year our
            <br />
            doors opened
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.15} className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Our History"
          title={`Since ${schoolFacts.founded},`}
          accent="for Manicaland's future"
          description={`${siteConfig.name} was founded in ${schoolFacts.founded} by a small group of Manicaland educators who believed Mutare's children deserved a school that took their results as seriously as they did. What began as three classrooms on a tea-and-coffee smallholding has grown into a full ECD-to-A-Level campus of ${schoolFacts.enrollment} students, without losing the close-knit, every-child-known character our founders intended.`}
        />
        <dl className="grid grid-cols-3 gap-6 border-t border-border pt-8">
          {[
            { label: "Students", value: schoolFacts.enrollment },
            { label: "Staff ratio", value: schoolFacts.staffToStudentRatio },
            { label: "Campus", value: schoolFacts.campusSize },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dd className="font-display text-3xl tracking-tight text-foreground sm:text-4xl">
                <CountUp value={stat.value} />
              </dd>
              <dt className="order-first text-[0.65rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
