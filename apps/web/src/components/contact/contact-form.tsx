"use client";

import { field } from "@/components/marketing/form-styles";
import { ArrowBadge, pill } from "@/components/marketing/pill";
import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { submitContactMessage } from "@/lib/api";
import { validatePhone } from "@/lib/form-validation";
import { Button } from "@vva/ui/components/button";
import { Input } from "@vva/ui/components/input";
import { Label } from "@vva/ui/components/label";
import { Textarea } from "@vva/ui/components/textarea";
import { cn } from "@vva/ui/lib/utils";
import { useState } from "react";
import { toast } from "sonner";

type FormState = {
  name: string;
  phone: string;
  subject: string;
  message: string;
  /** Honeypot — real users never see or fill this. */
  website: string;
};

const initialState: FormState = { name: "", phone: "", subject: "", message: "", website: "" };

type FormErrors = Partial<Record<keyof FormState, string>>;

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  const phoneError = validatePhone(values.phone, "Phone number");
  if (phoneError) errors.phone = phoneError;
  if (!values.subject.trim()) errors.subject = "Please enter a subject.";
  if (!values.message.trim()) errors.message = "Please enter a message.";
  return errors;
}

export function ContactForm() {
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
      await submitContactMessage({
        name: values.name.trim(),
        phone: values.phone.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        website: values.website,
      });
      toast.success("Message sent", {
        description: "Thanks for reaching out — we'll reply within 2 working days.",
      });
      setValues(initialState);
      setErrors({});
    } catch (error) {
      toast.error("Couldn't send your message", {
        description: error instanceof Error ? error.message : "Please try again in a moment.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Section containerClassName="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <Reveal className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Send us a"
          accent="message"
          description="Questions about fees, transport, uniforms or anything else? Write to us and we'll reply within 2 working days."
        />
      </Reveal>

      <Reveal delay={0.1}>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="relative flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 shadow-[0_30px_80px_-50px] shadow-deep/50 sm:p-10"
        >
          {/* Honeypot: invisible to real users, often auto-filled by bots. */}
          <div
            className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
            aria-hidden="true"
          >
            <Label htmlFor="contact-website">Website</Label>
            <input
              id="contact-website"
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
              <Label htmlFor="contact-name" className={field.label}>Your Name</Label>
              <Input
                id="contact-name"
                className={field.input}
                value={values.name}
                onChange={(event) => handleChange("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name ? <p className={field.error}>{errors.name}</p> : null}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="contact-phone" className={field.label}>Phone Number</Label>
              <Input
                id="contact-phone"
                type="tel"
                className={field.input}
                value={values.phone}
                onChange={(event) => handleChange("phone", event.target.value)}
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone ? <p className={field.error}>{errors.phone}</p> : null}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-subject" className={field.label}>Subject</Label>
            <Input
              id="contact-subject"
              className={field.input}
              value={values.subject}
              onChange={(event) => handleChange("subject", event.target.value)}
              aria-invalid={Boolean(errors.subject)}
            />
            {errors.subject ? <p className={field.error}>{errors.subject}</p> : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="contact-message" className={field.label}>Message</Label>
            <Textarea
              id="contact-message"
              className={field.textarea}
              value={values.message}
              onChange={(event) => handleChange("message", event.target.value)}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message ? <p className={field.error}>{errors.message}</p> : null}
          </div>

          <Button
            type="submit"
            disabled={submitting}
            className={cn(pill.base, pill.deep, pill.withBadge, "mt-1 self-start")}
          >
            {submitting ? "Sending…" : "Send Message"}
            <ArrowBadge tone="deep" className={submitting ? "animate-pulse" : undefined} />
          </Button>
        </form>
      </Reveal>
    </Section>
  );
}
