import { InquiryDialog } from "@/components/admissions/inquiry-dialog";
import { TourDialog } from "@/components/admissions/tour-dialog";
import { CtaPanel } from "@/components/marketing/cta-panel";
import { ArrowBadge, pill } from "@/components/marketing/pill";
import { Button } from "@vva/ui/components/button";
import { cn } from "@vva/ui/lib/utils";

type PageCtaProps = {
  title: string;
  description: string;
  /** Primary CTA always opens the inquiry dialog, so just its label is needed. */
  primaryLabel: string;
  /** Secondary CTA always opens the tour dialog, so just its label is needed. */
  secondaryLabel: string;
};

export function PageCta({ title, description, primaryLabel, secondaryLabel }: PageCtaProps) {
  return (
    <CtaPanel title={title} description={description}>
      <InquiryDialog
        trigger={
          <Button className={cn(pill.base, pill.accent, pill.withBadge)}>
            {primaryLabel}
            <ArrowBadge tone="accent" />
          </Button>
        }
      />
      <TourDialog
        trigger={
          <Button variant="outline" className={cn(pill.base, pill.glass)}>
            {secondaryLabel}
          </Button>
        }
      />
    </CtaPanel>
  );
}
