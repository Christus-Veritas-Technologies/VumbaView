import { schoolFacts } from "@/lib/site-config";

const items = [
  "ECD to A-Level",
  "ZIMSEC curriculum",
  "Every learner known by name",
  "Weekly assessment",
  "Science & computer labs",
  `${schoolFacts.campusSize} campus`,
  `Founded ${schoolFacts.founded}`,
  "Mutare, Manicaland",
] as const;

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((text) => (
        <li key={text} className="flex items-center">
          <span className="px-6 font-display text-2xl whitespace-nowrap text-foreground/70 italic sm:px-8 sm:text-3xl">
            {text}
          </span>
          <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-accent" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z"
            />
          </svg>
        </li>
      ))}
    </ul>
  );
}

/** Slow, endlessly scrolling band of school highlights. Pauses on hover. */
export function Ticker() {
  return (
    <div className="relative overflow-hidden border-b border-border py-7 sm:py-9 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
