"use client";

import { Container } from "@/components/marketing/container";
import { Eyebrow } from "@/components/marketing/eyebrow";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { motion, type Variants } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
};

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="px-3 pt-3 sm:px-4">
      <div className="relative isolate flex min-h-[26rem] overflow-hidden rounded-[2rem] bg-deep sm:min-h-[32rem] lg:min-h-[36rem]">
        <ParallaxImage src={image.src} alt={image.alt} priority sizes="100vw" strength={6} />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/55 to-deep/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/60 to-transparent" />

        <Container className="relative flex flex-col justify-end pt-28 pb-10 sm:pb-14">
          <motion.div initial="hidden" animate="visible" variants={container} className="flex flex-col gap-6">
            <motion.nav variants={item} aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/60">
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="size-3" aria-hidden="true" />
              <span className="text-white/85">{eyebrow}</span>
            </motion.nav>
            <motion.div variants={item}>
              <Eyebrow tone="light">{eyebrow}</Eyebrow>
            </motion.div>
            <motion.h1
              variants={item}
              className="max-w-3xl font-display text-[2.75rem] leading-[1] font-normal tracking-tight text-balance text-white sm:text-6xl lg:text-7xl"
            >
              {title}
            </motion.h1>
            <motion.p variants={item} className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              {description}
            </motion.p>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
