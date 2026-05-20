"use client";

import { motion } from "framer-motion";

const quotes = [
  {
    quote:
      "It feels like an extension of our ops team. Replies go out before I even open my inbox.",
    name: "Priya Shah",
    role: "Head of Ops, Northwind",
  },
  {
    quote:
      "Huge potential. We replaced a backlog of manual document review with one quiet worker.",
    name: "Daniel Owens",
    role: "COO, Globex",
  },
  {
    quote:
      "Real-time updates across our tools. The team stopped chasing status entirely.",
    name: "Marta Lindqvist",
    role: "Logistics Lead, Initech",
  },
  {
    quote:
      "Onboarded in a day. The speed-up on the first week paid for the whole quarter.",
    name: "Andre Costa",
    role: "Founder, Umbrella",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.18em] text-muted-foreground"
          >
            Loved by operators
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight"
          >
            From the teams running it every day.
          </motion.h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
          }}
          className="mt-14 grid md:grid-cols-2 gap-5"
        >
          {quotes.map((q) => (
            <motion.figure
              key={q.name}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
                },
              }}
              className="rounded-2xl border border-border bg-card p-7"
            >
              <blockquote className="text-lg leading-relaxed">
                “{q.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-subtle text-xs font-semibold">
                  {q.name
                    .split(" ")
                    .map((s) => s[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <span className="text-sm">
                  <span className="font-medium">{q.name}</span>
                  <span className="block text-muted-foreground text-xs">
                    {q.role}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
