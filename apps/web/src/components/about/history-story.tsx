import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { studentPhotos } from "@/lib/images";
import { schoolFacts, siteConfig } from "@/lib/site-config";

export function HistoryStory() {
  return (
    <Section containerClassName="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
      <Reveal className="flex flex-col gap-8">
        <SectionHeading
          eyebrow="Our Story"
          title="Three classrooms,"
          accent="one non-negotiable standard"
          description={`${siteConfig.name} opened its doors in ${schoolFacts.founded} on a smallholding along the Christmas Pass road, founded by a group of Manicaland teachers who had taught across Mutare's government schools and wanted to build something smaller and more deliberate. They started with three classrooms, a borrowed set of textbooks, and forty pupils.`}
        />
        <p className="border-l-2 border-accent pl-5 text-base leading-relaxed text-muted-foreground">
          In just a few short years, the campus has grown to {schoolFacts.campusSize} and{" "}
          {schoolFacts.enrollment} students from ECD to A-Level, but the founders&apos; original
          promise still holds: a teacher who knows your child&apos;s name, and a curriculum that
          prepares them for ZIMSEC and beyond.
        </p>
      </Reveal>
      <Reveal delay={0.15} className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[4/3] lg:aspect-[4/5]">
        <ParallaxImage
          src={studentPhotos[8]!.src}
          alt={studentPhotos[8]!.alt}
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </Reveal>
    </Section>
  );
}
