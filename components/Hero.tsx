"use client";

import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  animate,
} from "framer-motion";
import {
  ArrowRight,
  FileText,
  Mail,
  MessageSquare,
  Phone,
  Sigma,
  Boxes,
} from "lucide-react";

const workers = [
  {
    tag: "RATE WORKER",
    body: "Reads incoming RFQs, extracts shipment details, pulls rates from sheets or portals, and replies in seconds.",
    chips: ["RFQs", "PRICING", "SALES"],
  },
  {
    tag: "TRACK & TRACE",
    body: "Monitors every shipment around the clock, gathers status across carriers, and pings your team the moment anything changes.",
    chips: ["LIVE ETA", "ALERTS", "STATUS"],
  },
  {
    tag: "OPS COORDINATOR",
    body: "Orchestrates handoffs between tools, flags SLA risk early, and keeps your team focused on the work that matters.",
    chips: ["SLA", "HANDOFFS", "ROUTING"],
  },
];

const stats = [
  { value: 100, suffix: "%", label: "Task Coverage" },
  { value: 15, suffix: "x", label: "ROI" },
  { value: 10, suffix: "x", label: "Cost reduction" },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

const RING_SIZE_VW = 70;
const RING_BORDER_VW = 10;
const ORBIT_RADIUS_VW = 30;

const badges = [
  { Icon: MessageSquare, angle: 350 },
  { Icon: Mail, angle: 40 },
  { Icon: FileText, angle: 95 },
  { Icon: Sigma, angle: 150 },
  { Icon: Boxes, angle: 215 },
  { Icon: Phone, angle: 280 },
];

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [val, setVal] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) {
      setVal(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      delay: 0.4,
      ease: easeOut,
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [to, reduce]);
  return (
    <span>
      {val}
      {suffix}
    </span>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay: i * 0.09,
      ease: easeOut,
    },
  }),
};

export function Hero() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(
      () => setIdx((v) => (v + 1) % workers.length),
      4500,
    );
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FBF6EC] text-[#0E0F12] min-h-[calc(100vh-64px)] flex items-center"
    >
      <div
        className="pointer-events-none absolute"
        style={{
          top: "24px",
          right: `-25vw`,
          width: `${RING_SIZE_VW}vw`,
          height: `${RING_SIZE_VW}vw`,
        }}
      >
        <motion.div
          initial={reduce ? false : { scale: 0.94, opacity: 0 }}
          animate={reduce ? undefined : { scale: 1, opacity: 1 }}
          transition={{ duration: 1.3, delay: 0.1, ease: easeOut }}
          className="relative w-full h-full"
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: `${RING_BORDER_VW}vw solid #E7DFCD`,
              boxShadow:
                "inset 0 6px 24px rgba(20,16,8,0.06), 0 30px 60px rgba(20,16,8,0.06)",
            }}
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, rotate: reduce ? 0 : -360 }}
            transition={{
              opacity: { duration: 0.6, delay: 0.4 },
              rotate: { duration: 38, repeat: Infinity, ease: "linear" },
            }}
            className="absolute inset-0"
            style={{ transformOrigin: "50% 50%" }}
          >
            {badges.map((b, i) => {
              const rad = (b.angle * Math.PI) / 180;
              const x = Math.cos(rad) * ORBIT_RADIUS_VW;
              const y = Math.sin(rad) * ORBIT_RADIUS_VW;
              const Icon = b.Icon;
              return (
                <div
                  key={i}
                  className="absolute"
                  style={{
                    left: `calc(50% + ${x}vw)`,
                    top: `calc(50% + ${y}vw)`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <div
                    aria-hidden
                    className="absolute rounded-full bg-[#1B2444] opacity-55"
                    style={{
                      width: 190,
                      height: 190,
                      left: "50%",
                      top: "50%",
                      transform: "translate(-50%, -50%)",
                      filter: "blur(34px)",
                    }}
                  />
                  <motion.div
                    animate={reduce ? undefined : { rotate: 360 }}
                    transition={{
                      duration: 38,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="relative w-[82px] h-[82px] rounded-full bg-[#1B2444] flex items-center justify-center shadow-[0_10px_30px_rgba(20,16,8,0.35)] ring-1 ring-white/5"
                  >
                    <Icon
                      className="w-8 h-8 text-white"
                      strokeWidth={1.8}
                    />
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      <div className="relative w-full mx-auto max-w-7xl px-6 py-10 lg:py-12 grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 relative z-10">
          <motion.div custom={0} initial="hidden" animate="show" variants={fadeUp}>
            <span className="inline-block rounded-md bg-[#FFE0D6] text-[#C2410C] px-3 py-1.5 text-[11px] font-semibold tracking-[0.18em]">
              FROM INBOX TO INVOICE
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-5 text-[36px] md:text-[48px] lg:text-[56px] font-semibold leading-[1.05] tracking-tight"
          >
            AI Workers.
            <br />
            Built for modern teams.
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-4 max-w-md text-base md:text-[17px] text-[#4a4a4a] leading-relaxed"
          >
            They handle emails, process documents, and coordinate work across
            the tools you already use — 24/7 and multilingual.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-6"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-md bg-[#EA580C] text-white px-6 py-3 text-[13px] font-semibold tracking-[0.14em] hover:bg-[#C2410C] transition-colors shadow-[0_8px_24px_rgba(234,88,12,0.25)]"
            >
              CONTACT US
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-8 text-[11px] tracking-[0.22em] font-semibold text-[#6b6b6b]"
          >
            YOUR AI TEAM
          </motion.div>

          <div className="relative mt-3 max-w-md h-[200px]">
            <motion.div
              initial={{ opacity: 0, x: -24, y: 6, rotate: -10 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: -10 }}
              transition={{ delay: 0.85, duration: 0.8, ease: easeOut }}
              style={{ transformOrigin: "bottom right" }}
              className="absolute -left-4 top-3 w-[120px] h-[148px] rounded-md bg-white border border-[#E7DFCD] shadow-[0_6px_20px_rgba(20,16,8,0.06)] p-3 z-0"
            >
              <FileText className="w-4 h-4 text-[#a08a6c]" />
              <div className="mt-3 space-y-1.5">
                <div className="h-1.5 rounded bg-[#EFE6D2] w-3/4" />
                <div className="h-1.5 rounded bg-[#EFE6D2] w-full" />
                <div className="h-1.5 rounded bg-[#EFE6D2] w-5/6" />
                <div className="h-1.5 rounded bg-[#EFE6D2] w-2/3" />
              </div>
              <div className="absolute top-2 right-2 text-[9px] font-semibold tracking-[0.15em] text-[#a08a6c]">
                COPY
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -10, y: 10, rotate: 7 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 7 }}
              transition={{ delay: 0.95, duration: 0.8, ease: easeOut }}
              style={{ transformOrigin: "bottom left" }}
              className="absolute left-6 top-8 w-[120px] h-[148px] rounded-md bg-white border border-[#E7DFCD] shadow-[0_6px_20px_rgba(20,16,8,0.06)] p-3 z-[1]"
            >
              <FileText className="w-4 h-4 text-[#a08a6c]" />
              <div className="mt-3 space-y-1.5">
                <div className="h-1.5 rounded bg-[#EFE6D2] w-2/3" />
                <div className="h-1.5 rounded bg-[#EFE6D2] w-full" />
                <div className="h-1.5 rounded bg-[#EFE6D2] w-3/4" />
                <div className="h-1.5 rounded bg-[#EFE6D2] w-5/6" />
              </div>
              <div className="absolute top-2 right-2 text-[9px] font-semibold tracking-[0.15em] text-[#a08a6c]">
                DOCS
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7, ease: easeOut }}
              className="absolute left-[128px] top-0 right-0 z-10 rounded-xl bg-white border border-[#E7DFCD] shadow-[0_12px_40px_rgba(20,16,8,0.08)] p-4 min-h-[170px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: easeOut }}
                >
                  <div className="text-[11px] font-semibold tracking-[0.22em] text-[#0E0F12]">
                    {workers[idx].tag}
                  </div>
                  <p className="mt-2 text-[13px] text-[#5b5b5b] leading-relaxed">
                    {workers[idx].body}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {workers[idx].chips.map((c) => (
                      <span
                        key={c}
                        className="text-[10px] font-semibold tracking-[0.12em] text-[#0E0F12] bg-[#F5EFE2] rounded px-2 py-1"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="mt-3 flex gap-1.5">
                {workers.map((_, i) => (
                  <motion.div
                    key={i}
                    initial={false}
                    animate={{ width: i === idx ? 24 : 6 }}
                    transition={{ duration: 0.4, ease: easeOut }}
                    className={`h-1 rounded-full ${
                      i === idx ? "bg-[#1B2444]" : "bg-[#E7DFCD]"
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="lg:col-span-5 relative z-10">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.14, delayChildren: 1.1 },
              },
            }}
            className="flex flex-col gap-6 items-start lg:items-end text-left lg:text-right"
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, ease: easeOut },
                  },
                }}
              >
                <div className="text-[36px] md:text-[44px] font-semibold tracking-tight leading-none text-[#0E0F12]">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1.5 text-sm text-[#6b6b6b]">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
