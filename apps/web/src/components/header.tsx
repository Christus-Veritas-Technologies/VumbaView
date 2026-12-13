"use client";

import { InquiryDialog } from "@/components/admissions/inquiry-dialog";
import { BrandMark } from "@/components/brand-mark";
import { ArrowBadge, pill } from "@/components/marketing/pill";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { contactInfo, navLinks } from "@/lib/site-config";
import { Button } from "@vva/ui/components/button";
import { cn } from "@vva/ui/lib/utils";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import { ModeToggle } from "./mode-toggle";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  // Close the mobile menu whenever the route changes.
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
        <div
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border py-2 pr-2 pl-3 transition-[background-color,border-color,box-shadow] duration-500 sm:pl-4",
            scrolled || mobileOpen
              ? "border-border/80 bg-background/80 shadow-[0_12px_40px_-24px] shadow-deep/50 backdrop-blur-xl"
              : "border-transparent bg-background/40 backdrop-blur-md",
          )}
        >
          <BrandMark />

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main">
            {navLinks.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    active ? "text-deep-foreground" : "text-foreground/70 hover:text-foreground",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-deep"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ModeToggle />
            <InquiryDialog
              trigger={
                <Button className={cn(pill.base, pill.accent, pill.withBadge, "h-11")}>
                  Apply Now
                  <ArrowBadge tone="accent" className="size-8" />
                </Button>
              }
            />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ModeToggle />
            <Button
              variant="outline"
              size="icon"
              className="size-10 rounded-full"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="flex"
                  >
                    <X className="size-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="flex"
                  >
                    <Menu className="size-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {mobileOpen ? (
            <motion.div
              key="mobile-nav"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-3 top-full mt-2 origin-top overflow-hidden rounded-3xl border border-border bg-background/95 shadow-[0_24px_60px_-30px] shadow-deep/60 backdrop-blur-xl md:hidden"
            >
              <nav className="flex flex-col p-3" aria-label="Mobile">
                {navLinks.map(({ href, label }, index) => {
                  const active = pathname === href;
                  return (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index, duration: 0.3 }}
                    >
                      <Link
                        href={href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-4 py-3 font-display text-2xl tracking-tight transition-colors",
                          active
                            ? "bg-secondary text-foreground"
                            : "text-foreground/75 hover:bg-secondary/70 hover:text-foreground",
                        )}
                      >
                        {label}
                        <span className="font-sans text-xs text-muted-foreground tabular-nums">
                          0{index + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
                <div className="mt-3 flex flex-col gap-2 border-t border-border px-1 pt-4">
                  <InquiryDialog
                    trigger={
                      <Button
                        onClick={() => setMobileOpen(false)}
                        className={cn(pill.base, pill.accent, "w-full justify-between pl-6", pill.withBadge)}
                      >
                        Apply Now
                        <ArrowBadge tone="accent" />
                      </Button>
                    }
                  />
                  <a
                    href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                    className="flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Phone className="size-4" aria-hidden="true" />
                    {contactInfo.phone}
                  </a>
                </div>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
