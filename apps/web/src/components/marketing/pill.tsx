import { cn } from "@vva/ui/lib/utils";
import { ArrowRight } from "lucide-react";

/**
 * Shared class sets for the site's pill-shaped call-to-action buttons. They
 * layer on top of @vva/ui's Button (which supplies focus rings, the press
 * scale and the `group/button` hook the arrow badge animates from).
 */
export const pill = {
  base: "h-12 gap-2.5 rounded-full px-6 text-sm font-semibold md:text-sm transition-[background-color,box-shadow,transform] duration-300",
  deep: "bg-deep text-deep-foreground hover:bg-deep/90 shadow-[0_10px_30px_-14px] shadow-deep/70 dark:border-white/10",
  accent:
    "bg-accent text-accent-foreground hover:bg-accent/90 shadow-[0_10px_30px_-12px] shadow-accent/70",
  glass: "border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
  outline:
    "border-border bg-transparent text-foreground hover:border-foreground/20 hover:bg-secondary dark:bg-transparent",
  /** Pads the trailing edge less when an ArrowBadge sits at the end. */
  withBadge: "pr-1.5",
} as const;

type ArrowBadgeProps = {
  tone?: "accent" | "deep" | "light" | "outline";
  className?: string;
};

/** Round arrow chip that sits at the end of a pill button and nudges on hover. */
export function ArrowBadge({ tone = "deep", className }: ArrowBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-9 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover/button:translate-x-0.5 group-hover/button:-rotate-12",
        tone === "accent" && "bg-accent-foreground text-accent",
        tone === "deep" && "bg-white/15 text-white",
        tone === "light" && "bg-white text-deep",
        tone === "outline" && "bg-deep text-deep-foreground",
        className,
      )}
    >
      <ArrowRight className="size-4" />
    </span>
  );
}
