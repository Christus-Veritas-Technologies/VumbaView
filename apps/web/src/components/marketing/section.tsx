import { cn } from "@vva/ui/lib/utils";

import { Container } from "./container";

type SectionProps = React.ComponentProps<"section"> & {
  /**
   * `plain` sits on the page background. `tint` wraps the content in an
   * inset, rounded panel so alternating sections read as distinct blocks
   * rather than full-bleed colour bands.
   */
  tone?: "plain" | "tint";
  containerClassName?: string;
};

export function Section({
  tone = "plain",
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  if (tone === "tint") {
    return (
      <section className={cn("px-3 sm:px-4", className)} {...props}>
        <div className="rounded-[2rem] bg-secondary/60 py-20 sm:py-28 dark:bg-secondary/40">
          <Container className={containerClassName}>{children}</Container>
        </div>
      </section>
    );
  }

  return (
    <section className={cn("py-20 sm:py-28", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
