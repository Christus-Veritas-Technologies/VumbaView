import { cn } from "@vva/ui/lib/utils";

type EyebrowProps = React.ComponentProps<"span"> & {
  /** `light` for use on photos and the deep brand surface. */
  tone?: "default" | "light";
};

export function Eyebrow({ className, children, tone = "default", ...props }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-3 text-[0.7rem] font-semibold tracking-[0.22em] uppercase",
        tone === "light" ? "text-white/85" : "text-primary dark:text-accent",
        className,
      )}
      {...props}
    >
      <span className="h-px w-7 shrink-0 bg-accent" aria-hidden="true" />
      {children}
    </span>
  );
}
