"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";

const cases = [
  {
    client: "Vertex Digital",
    industry: "Real Estate",
    challenge:
      "A boutique agency was losing pitches because they couldn't offer web development in-house.",
    solution:
      "We built 14 client websites in 60 days under Vertex's brand, with full CMS handoffs.",
    metrics: [
      { label: "New Clients Won", value: "+8" },
      { label: "Revenue Added", value: "$42k/mo" },
      { label: "Team Size Change", value: "0 hires" },
    ],
    color: "from-indigo-500/30 to-violet-600/20",
    tag: "Web Development",
    tagColor: "bg-indigo-500/15 text-indigo-400",
  },
  {
    client: "Apex Growth Co.",
    industry: "E-commerce",
    challenge:
      "Overwhelmed founder running ads and SEO for 20 clients solo. Quality was slipping.",
    solution:
      "Peakline Studio took over fulfillment for 80% of their client base. Founder focused on sales.",
    metrics: [
      { label: "Client Retention", value: "+31%" },
      { label: "Monthly Recurring", value: "$67k" },
      { label: "Hours Saved/Week", value: "40+" },
    ],
    color: "from-emerald-500/20 to-cyan-600/10",
    tag: "SEO + Google Ads",
    tagColor: "bg-emerald-500/15 text-emerald-400",
  },
  {
    client: "Luminary Labs",
    industry: "SaaS",
    challenge:
      "Agency needed to offer AI automation to clients but had zero technical capacity.",
    solution:
      "We built 6 custom AI workflows for their clients, including lead scoring and email automation.",
    metrics: [
      { label: "Client LTV", value: "+180%" },
      { label: "Upsell Revenue", value: "$28k" },
      { label: "NPS Score", value: "94" },
    ],
    color: "from-violet-500/20 to-pink-600/10",
    tag: "AI Automation",
    tagColor: "bg-violet-500/15 text-violet-400",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
            Case Studies
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Real Agencies.{" "}
            <span className="gradient-text">Real Results.</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            These agencies didn't hire more people. They just found a better
            way to deliver.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.client}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl border border-white/10 hover:border-white/20 overflow-hidden transition-all duration-300 group"
            >
              {/* Header gradient */}
              <div className={`h-2 bg-gradient-to-r ${c.color}`} />

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${c.tagColor}`}
                    >
                      {c.tag}
                    </span>
                    <h3 className="text-white font-bold text-xl mt-2">
                      {c.client}
                    </h3>
                    <p className="text-slate-500 text-sm">{c.industry}</p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-slate-600 group-hover:text-indigo-400 transition-colors" />
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Challenge
                    </p>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {c.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Solution
                    </p>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {c.solution}
                    </p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/8">
                  {c.metrics.map((m) => (
                    <div key={m.label} className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <TrendingUp className="w-3 h-3 text-emerald-400" />
                        <span className="text-sm font-bold text-white">
                          {m.value}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
