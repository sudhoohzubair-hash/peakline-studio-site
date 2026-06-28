"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Star } from "lucide-react";
import DashboardIllustration from "./DashboardIllustration";

const badges = ["SOC 2 Compliant", "NDA Protected", "White-Label Ready"];
const stats = [
  { value: "340+", label: "Agencies Served" },
  { value: "98%", label: "On-Time Delivery" },
  { value: "4.9★", label: "Average Rating" },
  { value: "72h", label: "Avg Turnaround" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full">
                <Star className="w-3 h-3 fill-current" />
                Trusted by 340+ agencies worldwide
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={item}
              className="text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white"
            >
              Your Agency.{" "}
              <span className="gradient-text">Our Execution.</span>{" "}
              Zero Credit.
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={item}
              className="text-lg text-slate-400 leading-relaxed max-w-lg"
            >
              Peakline Studio is the invisible engine behind high-growth agencies. We
              fulfill client work — web design, SEO, ads, automation — entirely
              under your brand, so you close more deals without burning out your
              team.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={item} className="flex flex-wrap gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5"
              >
                Book a Discovery Call
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 glass text-slate-300 hover:text-white font-medium px-7 py-3.5 rounded-xl transition-all duration-200 hover:border-white/20"
              >
                View Services
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              variants={item}
              className="flex flex-wrap gap-3 pt-2"
            >
              {badges.map((b) => (
                <div
                  key={b}
                  className="flex items-center gap-1.5 text-xs text-slate-500"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  {b}
                </div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={item}
              className="grid grid-cols-4 gap-4 pt-4 border-t border-white/8"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold text-white">{s.value}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — illustration */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] as const }}
            className="hidden lg:block"
          >
            <DashboardIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
