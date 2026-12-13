"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import * as React from "react";

/**
 * Counts the leading number of a stat like "200+" up from zero the first
 * time it scrolls into view, keeping any prefix/suffix as-is. Values without
 * a leading number (e.g. "1:14") render unchanged.
 */
export function CountUp({ value, className }: { value: string | number; className?: string }) {
  const text = String(value);
  const match = text.match(/^(\D*)(\d[\d,]*)(.*)$/);
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const target = match ? Number(match[2]!.replace(/,/g, "")) : 0;
  // Ratios and similar (digits followed by more digits after a separator)
  // read oddly while counting, so only count plain numbers.
  const countable = Boolean(match) && !/^[:/]\d/.test(match?.[3] ?? "");
  const [current, setCurrent] = React.useState(countable && !reduce ? 0 : target);

  React.useEffect(() => {
    if (!inView || !countable || reduce) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setCurrent(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, countable, reduce, target]);

  if (!match || !countable) {
    return (
      <span ref={ref} className={className}>
        {text}
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="tabular-nums">
        {match[1]}
        {current}
        {match[3]}
      </span>
    </span>
  );
}
