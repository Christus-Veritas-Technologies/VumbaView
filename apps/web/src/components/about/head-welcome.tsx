import { Eyebrow } from "@/components/marketing/eyebrow";
import { Section } from "@/components/marketing/section";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Reveal } from "@/components/motion/reveal";
import { images } from "@/lib/images";
import { schoolFacts } from "@/lib/site-config";

export function HeadWelcome() {
  return (
    <Section containerClassName="grid items-center gap-14 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
      <Reveal className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl">
        <ParallaxImage
          src={images.teacherLecturing.src}
          alt={images.teacherLecturing.alt}
          sizes="(min-width: 1024px) 35vw, 100vw"
        />
      </Reveal>
      <Reveal delay={0.15} className="flex flex-col gap-7">
        <Eyebrow>A Note From Our Head</Eyebrow>
        <blockquote className="flex flex-col gap-6">
          <p className="font-display text-2xl leading-snug tracking-tight text-foreground sm:text-3xl">
            &ldquo;When parents visit VumbaView for the first time, I tell them the same thing I tell
            our staff every term: this school exists so that a child from Mutare can compete with
            anyone, anywhere, without losing who they are. We ground our students in ZIMSEC&apos;s
            rigor, but we never let a class get so large that a teacher stops noticing when a
            student is struggling — or thriving.&rdquo;
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            &ldquo;I invite you to walk our halls, sit in on a lesson, and meet the teachers who
            will know your child&apos;s name by their second week here.&rdquo;
          </p>
        </blockquote>
        <div className="flex items-center gap-4 border-t border-border pt-6">
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          <div>
            <p className="font-semibold text-foreground">{schoolFacts.headOfSchool.name}</p>
            <p className="text-sm text-muted-foreground">
              {schoolFacts.headOfSchool.title}, VumbaView Academy
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
