"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, FileText, TrendingUp, ArrowUpRight } from "lucide-react";

const features = [
  {
    icon: Mail,
    title: "Inbox Worker",
    blurb:
      "Triage email, draft replies in your voice, and route conversations to the right person — automatically.",
    bullets: ["Smart triage", "On-brand drafting", "Auto-routing"],
  },
  {
    icon: FileText,
    title: "Document Worker",
    blurb:
      "Read incoming documents, extract structured data, and push it into the systems your team already uses.",
    bullets: ["OCR & extraction", "Schema mapping", "1-click sync"],
  },
  {
    icon: TrendingUp,
    title: "Ops Worker",
    blurb:
      "Coordinate across tools, monitor SLAs, and surface what needs your attention before it becomes a problem.",
    bullets: ["Cross-tool actions", "SLA monitoring", "Daily digests"],
  },
];

export function Features() {
  const reduce = useReducedMotion();
  return (
    <section id="product" className="py-24 md:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.18em] text-muted-foreground"
          >
            What it does
          </motion.p>
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight"
          >
            Three workers. One team that scales.
          </motion.h2>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Drop them in where you need them. They learn your playbook, escalate
            when they should, and never sleep.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
          }}
          className="mt-14 grid md:grid-cols-3 gap-5"
        >
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
                  },
                }}
                whileHover={reduce ? undefined : { y: -4 }}
                className="group relative rounded-2xl border border-border bg-card p-7 transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
              >
                <div className="flex items-start justify-between">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-subtle">
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.blurb}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {f.bullets.map((b) => (
                    <li
                      key={b}
                      className="text-xs rounded-full bg-subtle px-2.5 py-1 text-muted-foreground"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
