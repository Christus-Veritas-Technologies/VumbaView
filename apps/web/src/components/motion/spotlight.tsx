"use client";

import { cn } from "@vva/ui/lib/utils";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import * as React from "react";

/**
 * A panel with a soft amber glow that follows the pointer. Used on the deep
 * brand call-to-action blocks. Falls back to a static glow on touch.
 */
export function Spotlight({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const x = useMotionValue(70);
  const y = useMotionValue(20);
  const sx = useSpring(x, { stiffness: 120, damping: 20 });
  const sy = useSpring(y, { stiffness: 120, damping: 20 });
  const background = useMotionTemplate`radial-gradient(520px circle at ${sx}% ${sy}%, color-mix(in oklch, var(--accent) 26%, transparent), transparent 65%)`;

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width) * 100);
    y.set(((event.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <div
      onPointerMove={handleMove}
      className={cn("relative isolate overflow-hidden", className)}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background }} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      {children}
    </div>
  );
}
