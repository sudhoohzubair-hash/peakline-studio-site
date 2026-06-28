"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Bot,
  Search,
  BarChart2,
  FileText,
  Database,
  PieChart,
  Mail,
  Palette,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Design & Dev",
    description:
      "Conversion-focused websites delivered under your brand. From landing pages to full CMS builds.",
    color: "from-indigo-500/20 to-indigo-600/10",
    iconColor: "text-indigo-400",
    border: "hover:border-indigo-500/40",
  },
  {
    icon: Bot,
    title: "AI Automation",
    description:
      "Custom AI workflows that eliminate repetitive tasks and make your clients look ahead of the curve.",
    color: "from-violet-500/20 to-violet-600/10",
    iconColor: "text-violet-400",
    border: "hover:border-violet-500/40",
  },
  {
    icon: Search,
    title: "SEO",
    description:
      "Technical SEO, content strategy, and link building that compounds over time. Rank and stay ranked.",
    color: "from-cyan-500/20 to-cyan-600/10",
    iconColor: "text-cyan-400",
    border: "hover:border-cyan-500/40",
  },
  {
    icon: BarChart2,
    title: "Google Ads",
    description:
      "Profitable paid search campaigns with tight attribution. We manage spend like it's our own money.",
    color: "from-orange-500/20 to-orange-600/10",
    iconColor: "text-orange-400",
    border: "hover:border-orange-500/40",
  },
  {
    icon: FileText,
    title: "Content Marketing",
    description:
      "Authority-building content at scale. Blog posts, case studies, and lead magnets your clients will love.",
    color: "from-emerald-500/20 to-emerald-600/10",
    iconColor: "text-emerald-400",
    border: "hover:border-emerald-500/40",
  },
  {
    icon: Database,
    title: "CRM Automation",
    description:
      "HubSpot, GoHighLevel, Salesforce — we build pipelines that nurture leads while clients sleep.",
    color: "from-pink-500/20 to-pink-600/10",
    iconColor: "text-pink-400",
    border: "hover:border-pink-500/40",
  },
  {
    icon: PieChart,
    title: "Analytics Dashboards",
    description:
      "Real-time reporting dashboards your clients will screenshot and show their board every month.",
    color: "from-blue-500/20 to-blue-600/10",
    iconColor: "text-blue-400",
    border: "hover:border-blue-500/40",
  },
  {
    icon: Mail,
    title: "Cold Email Outreach",
    description:
      "Inbox-landing outreach sequences that book calls. Infrastructure, copy, and A/B testing included.",
    color: "from-yellow-500/20 to-yellow-600/10",
    iconColor: "text-yellow-400",
    border: "hover:border-yellow-500/40",
  },
  {
    icon: Palette,
    title: "Branding",
    description:
      "Logo systems, brand guides, and visual identity that make your clients' brands unforgettable.",
    color: "from-rose-500/20 to-rose-600/10",
    iconColor: "text-rose-400",
    border: "hover:border-rose-500/40",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const card = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function Services() {
  return (
    <section id="services" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
            What We Deliver
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Every Service Your Clients Need.{" "}
            <span className="gradient-text">None of the Overhead.</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Offer a full-stack marketing suite without building a full-stack
            team. We plug into your agency as a silent delivery engine.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                variants={card}
                whileHover={{ y: -4 }}
                className={`group glass rounded-2xl p-6 border border-white/8 ${s.border} transition-all duration-300 cursor-default`}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-5 h-5 ${s.iconColor}`} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {s.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {s.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
