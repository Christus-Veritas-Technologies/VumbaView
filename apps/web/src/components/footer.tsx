import { InquiryDialog } from "@/components/admissions/inquiry-dialog";
import { BrandMark } from "@/components/brand-mark";
import { Container } from "@/components/marketing/container";
import { ArrowBadge, pill } from "@/components/marketing/pill";
import { contactInfo, navLinks, siteConfig } from "@/lib/site-config";
import { Button } from "@vva/ui/components/button";
import { cn } from "@vva/ui/lib/utils";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  const [mottoStart, mottoEnd] = siteConfig.motto.split(", ");

  return (
    <footer className="px-3 pt-8 pb-3 sm:px-4">
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-deep text-deep-foreground dark:border dark:border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-32 -z-10 size-[28rem] rounded-full bg-accent/15 blur-3xl"
        />
        <Container className="flex flex-col gap-14 py-16 sm:py-20">
          <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
            <p className="max-w-2xl font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl">
              {mottoStart},{" "}
              <em className="text-accent italic">{mottoEnd}.</em>
            </p>
            <InquiryDialog
              trigger={
                <Button className={cn(pill.base, pill.accent, pill.withBadge, "shrink-0")}>
                  Start an Application
                  <ArrowBadge tone="accent" />
                </Button>
              }
            />
          </div>

          <div className="grid gap-12 md:grid-cols-12">
            <div className="flex flex-col gap-5 md:col-span-5">
              <BrandMark tone="light" full />
              <p className="max-w-sm text-sm leading-relaxed text-white/65">
                {siteConfig.description}
              </p>
            </div>

            <div className="flex flex-col gap-4 md:col-span-3">
              <h3 className="text-[0.7rem] font-semibold tracking-[0.22em] text-white/50 uppercase">
                Explore
              </h3>
              <nav className="flex flex-col gap-2.5" aria-label="Footer">
                {navLinks.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className="group flex w-fit items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-4" />
                    {label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-4 md:col-span-4">
              <h3 className="text-[0.7rem] font-semibold tracking-[0.22em] text-white/50 uppercase">
                Visit &amp; contact
              </h3>
              <address className="flex flex-col gap-3 text-sm text-white/80 not-italic">
                <a
                  href={contactInfo.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition-colors hover:text-white"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{contactInfo.addressLines.join(", ")}</span>
                </a>
                <a
                  href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
                  {contactInfo.phone}
                </a>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
                  {contactInfo.email}
                </a>
              </address>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <span>
              &copy; {year} {siteConfig.name}. All rights reserved.
            </span>
            <div className="flex items-center gap-6">
              <span>Founded {siteConfig.founded} &middot; Mutare, Zimbabwe</span>
              <a
                href="#top"
                className="group flex items-center gap-2 text-white/75 transition-colors hover:text-white"
              >
                Back to top
                <span className="flex size-7 items-center justify-center rounded-full border border-white/20 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <ArrowUp className="size-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
