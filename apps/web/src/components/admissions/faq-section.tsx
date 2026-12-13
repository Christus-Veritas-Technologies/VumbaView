"use client";

import { Section } from "@/components/marketing/section";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@vva/ui/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";

const faqs = [
  {
    question: "What age can my child start at VumbaView?",
    answer:
      "We accept learners from ECD A (age 3) right through to Form 6. Most families enrol at ECD or Grade 1, but we also accept direct entry at any level, subject to a placement assessment.",
  },
  {
    question: "Do you accept transfer students mid-year?",
    answer:
      "Yes, subject to space and a successful placement assessment. Contact our admissions team directly to check availability for the current term.",
  },
  {
    question: "Is boarding available?",
    answer:
      "VumbaView Academy is a day school. We do not currently offer boarding, though we can recommend trusted transport providers serving the wider Mutare area.",
  },
  {
    question: "What language is instruction given in?",
    answer:
      "English is the medium of instruction throughout, in line with the ZIMSEC curriculum. Shona and Ndebele are offered as examinable subjects.",
  },
] as const;

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <Section containerClassName="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <Reveal className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          eyebrow="FAQ"
          title="Common"
          accent="admissions questions"
          description="Can't find what you're looking for? Our admissions team is happy to help."
        />
      </Reveal>

      <Reveal delay={0.1}>
        <ul className="flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;
            return (
              <li
                key={faq.question}
                className={cn(
                  "rounded-3xl border transition-colors duration-300",
                  isOpen ? "border-transparent bg-secondary/70 dark:bg-secondary/50" : "border-border bg-card hover:border-foreground/20",
                )}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 rounded-3xl px-6 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-7"
                  >
                    <span className="font-display text-lg text-foreground sm:text-xl">{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                        isOpen ? "rotate-45 bg-deep text-deep-foreground" : "bg-secondary text-foreground",
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl px-6 pb-6 text-sm leading-relaxed text-muted-foreground sm:px-7">
                        {faq.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Section>
  );
}
