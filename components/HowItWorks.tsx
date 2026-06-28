"use client";

import { motion } from "framer-motion";
import { Search, Lightbulb, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery",
    description:
      "We start with a 45-minute strategy call to map your pipeline, your clients, and your capacity gaps. No generic onboarding decks.",
    color: "text-indigo-400",
    bg: "from-indigo-500/20 to-indigo-600/5",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Strategy",
    description:
      "Our team builds a delivery blueprint — timelines, deliverable specs, and communication protocols tailored to your agency workflow.",
    color: "text-violet-400",
    bg: "from-violet-500/20 to-violet-600/5",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Delivery",
    description:
      "We execute. You get white-labeled deliverables with your branding. Clients think it came from you — because officially, it did.",
    color: "text-cyan-400",
    bg: "from-cyan-500/20 to-cyan-600/5",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Scale",
    description:
      "As you land more clients, we absorb the extra work without the extra headcount. Your margins grow. Your stress doesn't.",
    color: "text-emerald-400",
    bg: "from-emerald-500/20 to-emerald-600/5",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
            The Process
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            From Signed Contract to{" "}
            <span className="gradient-text">Delivered Results</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            A clean, four-step process designed to feel like an extension of
            your team — not a vendor relationship.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative mb-6">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.bg} border border-white/10 flex items-center justify-center`}
                    >
                      <Icon className={`w-7 h-7 ${step.color}`} />
                    </div>
                    <span className="absolute -top-2 -right-2 text-xs font-bold text-slate-600 bg-[#080b14] border border-white/10 rounded-full w-6 h-6 flex items-center justify-center">
                      {step.number.replace("0", "")}
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
