import { InquiryDialog } from "@/components/admissions/inquiry-dialog";
import { CtaPanel } from "@/components/marketing/cta-panel";
import { ArrowBadge, pill } from "@/components/marketing/pill";
import { Button } from "@vva/ui/components/button";
import { cn } from "@vva/ui/lib/utils";
import Link from "next/link";

export function ClosingCta() {
  return (
    <CtaPanel
      eyebrow="Come and visit"
      title="Ready to see VumbaView for yourself?"
      description="Book a campus tour, meet our teachers, and find out if VumbaView Academy is the right fit for your child."
    >
      <InquiryDialog
        trigger={
          <Button className={cn(pill.base, pill.accent, pill.withBadge)}>
            Start an Application
            <ArrowBadge tone="accent" />
          </Button>
        }
      />
      <Button render={<Link href="/contact" />} variant="outline" className={cn(pill.base, pill.glass)}>
        Contact Admissions
      </Button>
    </CtaPanel>
  );
}
