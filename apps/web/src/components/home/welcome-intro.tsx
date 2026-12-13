import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { pill } from "@/components/marketing/pill";
import { MotionLink } from "@/components/motion/motion-link";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { studentPhotos } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@vva/ui/components/button";
import { cn } from "@vva/ui/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  {
    href: "/about",
    label: "About Us",
    image: studentPhotos[0]!,
    caption: `Our story since ${siteConfig.founded}`,
    layout: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  },
  {
    href: "/academics",
    label: "Academics",
    image: studentPhotos[2]!,
    caption: "ECD to A-Level",
    layout: "lg:col-span-2",
  },
  {
    href: "/academics",
    label: "Facilities",
    image: studentPhotos[4]!,
    caption: "Labs, library & sport",
    layout: "",
  },
  {
    href: "/admissions",
    label: "Admissions",
    image: studentPhotos[8]!,
    caption: "Join our community",
    layout: "",
  },
] as const;

export function WelcomeIntro() {
  return (
    <Section containerClassName="flex flex-col gap-14">
      <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Welcome"
          title="Discover life at"
          accent="VumbaView Academy"
          description="From ECD playgroups to A-Level science labs, every learner at VumbaView is known by name and pushed toward measurable results."
        />
        <Button render={<Link href="/about" />} variant="outline" className={cn(pill.base, pill.outline, "shrink-0")}>
          Learn More
        </Button>
      </Reveal>

      <StaggerGroup className="grid auto-rows-[15rem] gap-3 sm:grid-cols-2 sm:auto-rows-[17rem] lg:grid-cols-4">
        {quickLinks.map((item, index) => (
          <StaggerItem key={item.label} className={item.layout}>
            <MotionLink
              href={item.href}
              whileTap={{ scale: 0.98 }}
              className="group relative block size-full overflow-hidden rounded-3xl bg-deep"
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes={index === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
              <span className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:bg-accent group-hover:text-accent-foreground">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 sm:p-6">
                <span className="text-[0.65rem] font-semibold tracking-[0.2em] text-white/70 uppercase">
                  {item.caption}
                </span>
                <span
                  className={cn(
                    "font-display tracking-tight text-white",
                    index === 0 ? "text-4xl sm:text-5xl" : "text-3xl",
                  )}
                >
                  {item.label}
                </span>
              </div>
            </MotionLink>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}
