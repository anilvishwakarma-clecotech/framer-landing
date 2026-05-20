"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Shield,
  Globe,
  Clock,
  Sparkles,
  Users,
} from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  {
    icon: Zap,
    title: "Plugs into your stack",
    body: "Gmail, Outlook, Slack, WhatsApp, Drive, Notion — Acme AI joins the tools you already use.",
  },
  {
    icon: Shield,
    title: "Private by default",
    body: "SOC 2-ready architecture. Your data never trains shared models — only your workers learn from it.",
  },
  {
    icon: Globe,
    title: "Multilingual out of the box",
    body: "Workers read and respond in 50+ languages without you configuring anything.",
  },
  {
    icon: Clock,
    title: "Always on",
    body: "While your team sleeps, your workers triage, draft, and prepare. Mornings start ahead of schedule.",
  },
  {
    icon: Sparkles,
    title: "Captures your playbook",
    body: "Every correction makes them sharper. The institutional knowledge stays even when teammates move on.",
  },
  {
    icon: Users,
    title: "Built for teams",
    body: "Granular roles, shared inboxes, and audit trails so the whole team can trust what the workers do.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className="py-24 md:py-32 bg-subtle border-t border-border">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Why Acme AI
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">
              An extension of your team — not another tool to manage.
            </h2>
          </Reveal>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.07 } },
          }}
          className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10"
        >
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
                  },
                }}
                className="flex flex-col"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-card border border-border">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {it.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {it.body}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
