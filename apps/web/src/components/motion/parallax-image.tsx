"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import * as React from "react";

type ParallaxImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** How far, in percent of the frame, the photo drifts while scrolling past. */
  strength?: number;
};

/**
 * A `fill` image that drifts slightly slower than the page as it scrolls,
 * for a gentle depth effect on hero and feature photos. The parent must be
 * `relative` with `overflow-hidden`.
 */
export function ParallaxImage({
  src,
  alt,
  sizes,
  priority,
  className,
  strength = 8,
}: ParallaxImageProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className="absolute inset-0">
      <motion.div
        style={reduce ? undefined : { y }}
        className="absolute -inset-y-[10%] inset-x-0"
      >
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={className ?? "object-cover"} />
      </motion.div>
    </div>
  );
}
