import { pill } from "@/components/marketing/pill";
import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { contactInfo } from "@/lib/site-config";
import { cn } from "@vva/ui/lib/utils";
import { ArrowUpRight } from "lucide-react";

export function LocationMap() {
  return (
    <Section tone="tint" className="mt-14" containerClassName="flex flex-col gap-10">
      <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow="Find Us" title="Find us in" accent="Mutare, Manicaland" />
        <a
          href={contactInfo.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            pill.base,
            pill.outline,
            "group inline-flex shrink-0 items-center border bg-background dark:bg-background",
          )}
        >
          Open in Google Maps
          <ArrowUpRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </Reveal>
      <Reveal delay={0.12}>
        <div className="overflow-hidden rounded-3xl bg-card p-2 shadow-[0_30px_80px_-50px] shadow-deep/50">
          <iframe
            src={contactInfo.mapEmbedSrc}
            title="Map showing VumbaView Academy location in Mutare"
            className="h-[26rem] w-full rounded-[1.25rem] grayscale-[35%] transition-[filter] duration-700 hover:grayscale-0"
            loading="lazy"
          />
        </div>
      </Reveal>
    </Section>
  );
}
