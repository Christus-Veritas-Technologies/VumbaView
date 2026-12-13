import { Container } from "@/components/marketing/container";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { Reveal } from "@/components/motion/reveal";
import { Spotlight } from "@/components/motion/spotlight";

type CtaPanelProps = {
  eyebrow?: string;
  title: string;
  description: string;
  /** The buttons — kept as children so each page can wire its own dialogs/links. */
  children: React.ReactNode;
};

/** Deep brand call-to-action block with a pointer-following amber glow. */
export function CtaPanel({ eyebrow = "Admissions open", title, description, children }: CtaPanelProps) {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <Reveal>
          <Spotlight className="flex flex-col items-center gap-7 rounded-[2rem] bg-deep px-6 py-20 text-center text-deep-foreground sm:px-16 sm:py-24 dark:border dark:border-white/10">
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
            <h2 className="max-w-2xl font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-6xl">
              {title}
            </h2>
            <p className="max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">{description}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">{children}</div>
          </Spotlight>
        </Reveal>
      </Container>
    </section>
  );
}
