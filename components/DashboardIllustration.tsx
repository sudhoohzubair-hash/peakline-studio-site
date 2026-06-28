"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, Globe, CheckCircle } from "lucide-react";

const metrics = [
  { label: "Revenue", value: "+284%", color: "text-emerald-400" },
  { label: "Clients", value: "47", color: "text-indigo-400" },
  { label: "Projects", value: "12 live", color: "text-violet-400" },
];

const tasks = [
  { label: "Website redesign delivered", done: true },
  { label: "SEO audit complete", done: true },
  { label: "Google Ads campaign live", done: true },
  { label: "CRM automation setup", done: false },
];

export default function DashboardIllustration() {
  return (
    <div className="relative animate-float">
      {/* Main card */}
      <div className="glass-strong rounded-2xl p-6 shadow-2xl shadow-indigo-500/10 border border-white/10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest">
              Agency Dashboard
            </p>
            <p className="text-white font-semibold mt-0.5">Momentum Agency</p>
          </div>
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {metrics.map((m) => (
            <div key={m.label} className="glass rounded-xl p-3">
              <p className="text-xs text-slate-500 mb-1">{m.label}</p>
              <p className={`text-lg font-bold ${m.color}`}>{m.value}</p>
            </div>
          ))}
        </div>

        {/* Chart placeholder */}
        <div className="glass rounded-xl p-4 mb-4">
          <div className="flex items-end justify-between gap-1 h-20">
            {[40, 60, 45, 80, 65, 90, 75, 100, 85, 95, 88, 100].map(
              (h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.05 + 0.5, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
                  className="flex-1 rounded-sm bg-gradient-to-t from-indigo-600 to-indigo-400 opacity-80"
                />
              )
            )}
          </div>
          <div className="flex items-center gap-2 mt-3">
            <TrendingUp className="w-3 h-3 text-emerald-400" />
            <p className="text-xs text-slate-400">
              Revenue up <span className="text-emerald-400 font-medium">+42%</span> this month
            </p>
          </div>
        </div>

        {/* Tasks */}
        <div className="flex flex-col gap-2">
          {tasks.map((t) => (
            <div key={t.label} className="flex items-center gap-2.5">
              <CheckCircle
                className={`w-4 h-4 shrink-0 ${
                  t.done ? "text-emerald-400" : "text-slate-600"
                }`}
              />
              <span
                className={`text-xs ${
                  t.done ? "text-slate-300" : "text-slate-500"
                }`}
              >
                {t.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Floating badge — delivered by scalehaus */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute -bottom-4 -left-4 glass-strong rounded-xl px-4 py-3 border border-white/10 shadow-xl"
      >
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-indigo-400" />
          <div>
            <p className="text-xs text-slate-500">Fulfilled by</p>
            <p className="text-xs font-semibold text-white">Peakline Studio</p>
          </div>
          <div className="ml-2 w-1.5 h-1.5 bg-emerald-400 rounded-full" />
        </div>
      </motion.div>

      {/* Floating badge — new client */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute -top-4 -right-4 glass-strong rounded-xl px-4 py-3 border border-white/10 shadow-xl"
      >
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-violet-400" />
          <div>
            <p className="text-xs text-slate-500">New client signed</p>
            <p className="text-xs font-semibold text-white">$8,400 / mo</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
