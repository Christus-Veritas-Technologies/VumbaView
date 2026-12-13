import { Container } from "@/components/marketing/container";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { schoolFacts } from "@/lib/site-config";

// No individual staff headshot exists yet, so this uses an initials badge
// rather than a real student photo — those are real candid group photos of
// students and would misrepresent a specific named staff member if used as
// a portrait. Swap in a real headshot here once one is available.
function initials(name: string) {
  return name
    .replace(/^(Mrs\.|Mr\.|Ms\.|Dr\.)\s*/i, "")
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function HeadQuote() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-10 text-center">
          <Eyebrow>From the Head of School</Eyebrow>
          <figure className="flex flex-col items-center gap-10">
          <blockquote className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 font-display text-[9rem] leading-none text-accent/30 select-none"
            >
              &ldquo;
            </span>
            <p className="relative font-display text-2xl leading-snug tracking-tight text-foreground text-balance sm:text-4xl sm:leading-[1.2]">
              We tell every new family the same thing: VumbaView is not the easiest school, but it
              is <em className="text-primary italic dark:text-accent">the most caring.</em> We hold
              our students to a high standard because Mutare and Zimbabwe will hold them to one too
              — and we want them ready.
            </p>
          </blockquote>
          <figcaption className="flex items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-full bg-deep font-display text-xl text-deep-foreground italic ring-4 ring-accent/30">
              {initials(schoolFacts.headOfSchool.name)}
            </span>
            <span className="flex flex-col text-left">
              <span className="font-semibold text-foreground">{schoolFacts.headOfSchool.name}</span>
              <span className="text-sm text-muted-foreground">{schoolFacts.headOfSchool.title}</span>
            </span>
          </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
