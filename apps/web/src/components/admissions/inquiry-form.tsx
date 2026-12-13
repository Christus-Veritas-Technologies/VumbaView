"use client";

import { field } from "@/components/marketing/form-styles";
import { ArrowBadge, pill } from "@/components/marketing/pill";
import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { ACADEMIC_LEVELS, LEVEL_LABELS } from "@/lib/academic-levels";
import { submitInquiry } from "@/lib/api";
import { validatePhone } from "@/lib/form-validation";
import { contactInfo } from "@/lib/site-config";
import { Button } from "@vva/ui/components/button";
import { Input } from "@vva/ui/components/input";
import { Label } from "@vva/ui/components/label";
import { Textarea } from "@vva/ui/components/textarea";
import { cn } from "@vva/ui/lib/utils";
import { Clock, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type FormState = {
  parentName: string;
  phone: string;
  childName: string;
  level: string;
  message: string;
  /** Honeypot — real users never see or fill this. */
  website: string;
};

const initialState: FormState = {
  parentName: "",
  phone: "",
  childName: "",
  level: "",
  message: "",
  website: "",
};

type FormErrors = Partial<Record<keyof FormState, string>>;

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.parentName.trim()) errors.parentName = "Please enter your full name.";
  const phoneError = validatePhone(values.phone, "Phone number");
  if (phoneError) errors.phone = phoneError;
  if (!values.childName.trim()) errors.childName = "Please enter your child's name.";
  if (!values.level) errors.level = "Please select an academic level.";
  return errors;
}

type InquiryFormFieldsProps = {
  onSuccess?: () => void;
  /** Same form/endpoint, tagged so staff can tell tour requests from full applications. Defaults to "APPLICATION". */
  type?: "APPLICATION" | "TOUR_REQUEST";
  submitLabel?: string;
};

/**
 * The actual form — fields, validation, and the real backend submission.
 * This is the single source of truth reused both inline on the admissions
 * page (via `InquiryForm` below) and inside the navbar's `InquiryDialog` and
 * `TourDialog`, so all three surfaces behave identically and hit the same API.
 */
export function InquiryFormFields({
  onSuccess,
  type = "APPLICATION",
  submitLabel = "Submit Inquiry",
}: InquiryFormFieldsProps = {}) {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await submitInquiry({
        parentName: values.parentName.trim(),
        phone: values.phone.trim(),
        childName: values.childName.trim(),
        level: values.level,
        message: values.message.trim() || undefined,
        website: values.website,
        type,
      });
      toast.success(type === "TOUR_REQUEST" ? "Tour request received" : "Inquiry received", {
        description: "Our admissions team will contact you within 3 working days.",
      });
      setValues(initialState);
      setErrors({});
      onSuccess?.();
    } catch (error) {
      toast.error("Couldn't send your inquiry", {
        description: error instanceof Error ? error.message : "Please try again in a moment.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {/* Honeypot: invisible to real users, often auto-filled by bots. */}
      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <Label htmlFor="website">Website</Label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => handleChange("website", event.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="parentName" className={field.label}>Parent / Guardian Name</Label>
          <Input
            id="parentName"
            className={field.input}
            value={values.parentName}
            onChange={(event) => handleChange("parentName", event.target.value)}
            aria-invalid={Boolean(errors.parentName)}
          />
          {errors.parentName ? (
            <p className={field.error}>{errors.parentName}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="phone" className={field.label}>Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            className={field.input}
            value={values.phone}
            onChange={(event) => handleChange("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <p className={field.error}>{errors.phone}</p> : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="childName" className={field.label}>Child's Full Name</Label>
          <Input
            id="childName"
            className={field.input}
            value={values.childName}
            onChange={(event) => handleChange("childName", event.target.value)}
            aria-invalid={Boolean(errors.childName)}
          />
          {errors.childName ? (
            <p className={field.error}>{errors.childName}</p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="level" className={field.label}>Academic Level Applying For</Label>
        <select
          id="level"
          className={field.select}
          value={values.level}
          onChange={(event) => handleChange("level", event.target.value)}
          aria-invalid={Boolean(errors.level)}
        >
          <option value="">Select a level&hellip;</option>
          {ACADEMIC_LEVELS.map((level) => (
            <option key={level} value={level}>
              {LEVEL_LABELS[level]}
            </option>
          ))}
        </select>
        {errors.level ? <p className={field.error}>{errors.level}</p> : null}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message" className={field.label}>Anything else we should know? (optional)</Label>
        <Textarea
          id="message"
          className={field.textarea}
          value={values.message}
          onChange={(event) => handleChange("message", event.target.value)}
        />
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className={cn(pill.base, pill.deep, pill.withBadge, "mt-1 self-start")}
      >
        {submitting ? "Sending…" : submitLabel}
        <ArrowBadge tone="deep" className={submitting ? "animate-pulse" : undefined} />
      </Button>
    </form>
  );
}

/** Page-section wrapper around InquiryFormFields, used inline on /admissions. */
export function InquiryForm() {
  return (
    <Section id="apply" containerClassName="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <Reveal className="flex flex-col gap-10 lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          eyebrow="Admissions Inquiry"
          title="Start your child's"
          accent="VumbaView journey"
          description="Tell us a little about your child and we'll be in touch to guide you through the next steps."
        />
        <ul className="flex flex-col gap-4 border-t border-border pt-8 text-sm">
          <li className="flex items-center gap-3 text-muted-foreground">
            <span className="flex size-10 items-center justify-center rounded-full bg-background text-primary dark:text-accent">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-foreground">
              {contactInfo.phone}
            </a>
          </li>
          <li className="flex items-center gap-3 text-muted-foreground">
            <span className="flex size-10 items-center justify-center rounded-full bg-background text-primary dark:text-accent">
              <Mail className="size-4" aria-hidden="true" />
            </span>
            <a href={`mailto:${contactInfo.admissionsEmail}`} className="transition-colors hover:text-foreground">
              {contactInfo.admissionsEmail}
            </a>
          </li>
          <li className="flex items-center gap-3 text-muted-foreground">
            <span className="flex size-10 items-center justify-center rounded-full bg-background text-primary dark:text-accent">
              <Clock className="size-4" aria-hidden="true" />
            </span>
            {contactInfo.officeHours}
          </li>
        </ul>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-50px] shadow-deep/50 sm:p-10">
          <InquiryFormFields />
        </div>
      </Reveal>
    </Section>
  );
}
