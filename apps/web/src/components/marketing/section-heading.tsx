import { cn } from "@vva/ui/lib/utils";

import { Eyebrow } from "./eyebrow";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  /** Closing phrase of the title, set in italic for the two-tone headline pattern. */
  accent?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "light";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  tone = "default",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2
        className={cn(
          "max-w-3xl font-display text-4xl leading-[1.05] font-normal tracking-tight text-balance sm:text-5xl",
          tone === "light" ? "text-white" : "text-foreground",
        )}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <em
              className={cn(
                "font-display italic",
                tone === "light" ? "text-accent" : "text-primary dark:text-accent",
              )}
            >
              {accent}
            </em>
          </>
        ) : null}
      </h2>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-pretty sm:text-lg",
            tone === "light" ? "text-white/75" : "text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
