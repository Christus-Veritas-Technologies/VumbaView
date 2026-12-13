"use client";

import { InquiryFormFields } from "@/components/admissions/inquiry-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@vva/ui/components/dialog";
import * as React from "react";
import { useState } from "react";

type TourDialogProps = {
  trigger: React.ReactElement;
};

/**
 * Same underlying form/endpoint as InquiryDialog, tagged `type="TOUR_REQUEST"`
 * so it lands in the same admissions pipeline but is distinguishable from a
 * full application once staff-facing triage views exist.
 */
export function TourDialog({ trigger }: TourDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />
      <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto rounded-[2rem] border border-border bg-card p-6 shadow-2xl sm:p-9">
        <DialogHeader className="mb-6 gap-2">
          <DialogTitle className="font-display text-3xl leading-tight font-normal tracking-tight">Book a campus tour</DialogTitle>
          <DialogDescription className="text-sm leading-relaxed">
            Tell us a little about your child and we&apos;ll be in touch to schedule your visit.
          </DialogDescription>
        </DialogHeader>
        <InquiryFormFields
          type="TOUR_REQUEST"
          submitLabel="Request a Tour"
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
