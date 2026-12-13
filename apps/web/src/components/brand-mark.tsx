import { siteConfig } from "@/lib/site-config";
import { cn } from "@vva/ui/lib/utils";
import Link from "next/link";

/** The "VV" monogram plus school name, used in the header and footer. */
export function BrandMark({
  tone = "default",
  full = false,
  className,
}: {
  tone?: "default" | "light";
  /** Show the full school name instead of the short one. */
  full?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full font-display text-base font-medium tracking-tight italic transition-transform duration-500 ease-out group-hover:rotate-[-8deg]",
          tone === "light" ? "bg-accent text-accent-foreground" : "bg-deep text-deep-foreground",
        )}
      >
        VV
      </span>
      <span
        className={cn(
          "font-display text-lg leading-none tracking-tight",
          tone === "light" ? "text-white" : "text-foreground",
          !full && "hidden sm:inline",
        )}
      >
        {full ? siteConfig.name : siteConfig.shortName}
      </span>
    </Link>
  );
}
