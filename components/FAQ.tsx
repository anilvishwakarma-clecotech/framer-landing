"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "How long does it take to get an AI worker live?",
    a: "Most teams onboard in under a week. You connect your tools, share examples of how you'd like things handled, and the worker starts in supervised mode.",
  },
  {
    q: "Where does my data live?",
    a: "Your data stays in your tenant, encrypted at rest and in transit. We never use customer data to train shared models.",
  },
  {
    q: "Can workers escalate to a human?",
    a: "Yes. You define the rules: confidence thresholds, sensitive topics, VIP senders — anything that should land in a human's queue.",
  },
  {
    q: "Which tools do you integrate with?",
    a: "Gmail, Outlook, Slack, WhatsApp, Drive, Notion, Linear, Salesforce, HubSpot, and more. If you don't see yours, we'll likely add it.",
  },
  {
    q: "How is pricing structured?",
    a: "Per active worker, with usage-based add-ons for high volume. Talk to us about pilot pricing.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 md:py-32 border-t border-border bg-subtle">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            FAQ
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">
            Questions, answered.
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-border border-y border-border bg-card rounded-2xl overflow-hidden">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  className="w-full flex items-center justify-between gap-6 text-left px-6 py-5 hover:bg-subtle transition-colors"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-medium">{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0 text-muted-foreground"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1] as const,
                      }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
