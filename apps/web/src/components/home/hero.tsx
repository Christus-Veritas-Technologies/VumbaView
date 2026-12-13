"use client";

import { InquiryDialog } from "@/components/admissions/inquiry-dialog";
import { Container } from "@/components/marketing/container";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { ArrowBadge, pill } from "@/components/marketing/pill";
import { CountUp } from "@/components/motion/count-up";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { studentPhotos } from "@/lib/images";
import { schoolFacts, siteConfig } from "@/lib/site-config";
import { Button } from "@vva/ui/components/button";
import { cn } from "@vva/ui/lib/utils";
import { motion, type Variants } from "framer-motion";
import Link from "next/link";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

/** Each headline line slides up from behind a mask. */
const line: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
};

const stats = [
  { label: "Founded", value: String(schoolFacts.founded) },
  { label: "Students", value: schoolFacts.enrollment },
  { label: "Staff ratio", value: schoolFacts.staffToStudentRatio },
] as const;

export function Hero() {
  const [mottoStart, mottoEnd] = siteConfig.motto.split(", ");

  return (
    <section className="px-3 pt-3 sm:px-4">
      <div className="relative isolate flex min-h-[calc(100svh-6.5rem)] overflow-hidden rounded-[2rem] bg-deep">
        <ParallaxImage
          src={studentPhotos[9]!.src}
          alt={studentPhotos[9]!.alt}
          priority
          sizes="100vw"
          strength={6}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/55 to-deep/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/70 via-deep/10 to-transparent" />

        <Container className="relative flex flex-col justify-end gap-12 pt-28 pb-8 sm:pb-12 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={container}
            className="flex max-w-3xl flex-col gap-7"
          >
            <motion.div variants={item}>
              <Eyebrow tone="light">
                {siteConfig.shortName} Academy &middot; Mutare, Zimbabwe
              </Eyebrow>
            </motion.div>

            <h1 className="font-display text-[3.25rem] leading-[0.95] font-normal tracking-tight text-white sm:text-7xl lg:text-[5.75rem]">
              <span className="sr-only">{siteConfig.name}: </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span variants={line} className="block">
                  {mottoStart},
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.12em]">
                <motion.em variants={line} className="block text-accent italic">
                  {mottoEnd}.
                </motion.em>
              </span>
            </h1>

            <motion.p
              variants={item}
              className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
            >
              An ECD-to-A-Level ZIMSEC day school in Mutare, where {schoolFacts.enrollment}{" "}
              students are held to a single standard: results that open doors to university and
              beyond.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-3">
              <InquiryDialog
                trigger={
                  <Button className={cn(pill.base, pill.accent, pill.withBadge)}>
                    Begin Your Application
                    <ArrowBadge tone="accent" />
                  </Button>
                }
              />
              <Button render={<Link href="/academics" />} variant="outline" className={cn(pill.base, pill.glass)}>
                See Our Results
              </Button>
            </motion.div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="grid w-full shrink-0 grid-cols-3 divide-x divide-white/15 rounded-3xl border border-white/15 bg-white/10 p-1 backdrop-blur-xl sm:max-w-md lg:w-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 px-4 py-4 sm:px-6">
                <dt className="text-[0.65rem] font-semibold tracking-[0.18em] text-white/60 uppercase">
                  {stat.label}
                </dt>
                <dd className="font-display text-3xl tracking-tight text-white sm:text-4xl">
                  {stat.label === "Founded" ? stat.value : <CountUp value={stat.value} />}
                </dd>
              </div>
            ))}
          </motion.dl>
        </Container>
      </div>
    </section>
  );
}
