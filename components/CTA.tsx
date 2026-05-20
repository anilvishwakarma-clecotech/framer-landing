"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="demo" className="py-24 md:py-32 border-t border-border">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          className="relative overflow-hidden rounded-3xl bg-accent text-white p-10 md:p-16"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-white/5 blur-3xl" />

          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight max-w-2xl">
              Put a worker on the boring stuff. Get your team back.
            </h2>
            <p className="mt-4 text-white/70 max-w-xl">
              See a live demo on your own data. Most teams know within 20 minutes whether
              it's the right fit.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white text-accent px-5 py-3 text-sm font-medium hover:bg-white/90 transition-colors"
              >
                Book a demo
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                id="contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Contact us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
