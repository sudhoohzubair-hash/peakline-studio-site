"use client";

import { motion } from "framer-motion";
import { CheckCircle, XCircle, MinusCircle } from "lucide-react";

const rows: { feature: string; traditional: boolean | "mixed"; freelancer: boolean | "mixed"; us: boolean | "mixed" }[] = [
  { feature: "Speed of Delivery", traditional: false, freelancer: "mixed", us: true },
  { feature: "Predictable Pricing", traditional: false, freelancer: false, us: true },
  { feature: "Single Point of Contact", traditional: false, freelancer: true, us: true },
  { feature: "Scalable Capacity", traditional: false, freelancer: false, us: true },
  { feature: "White-Label Delivery", traditional: false, freelancer: false, us: true },
  { feature: "Consistent Quality", traditional: false, freelancer: "mixed", us: true },
  { feature: "No Hiring / Firing", traditional: false, freelancer: false, us: true },
  { feature: "Full Service Range", traditional: true, freelancer: false, us: true },
  { feature: "NDA & IP Protection", traditional: true, freelancer: "mixed", us: true },
];

function Cell({ value }: { value: boolean | "mixed" }) {
  if (value === true)
    return <CheckCircle className="w-5 h-5 text-emerald-400 mx-auto" />;
  if (value === "mixed")
    return <MinusCircle className="w-5 h-5 text-yellow-500 mx-auto" />;
  return <XCircle className="w-5 h-5 text-red-500/70 mx-auto" />;
}

export default function WhyUs() {
  return (
    <section id="why-us" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-indigo-600/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
            The Honest Comparison
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Why Agencies Choose Us Over{" "}
            <span className="gradient-text">Every Alternative</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Hiring is slow. Freelancers are unpredictable. Traditional agencies
            compete with you. We exist to make you unstoppable.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl border border-white/10 overflow-hidden"
        >
          {/* Table header */}
          <div className="grid grid-cols-4 bg-white/4 border-b border-white/8">
            <div className="p-5 text-sm font-semibold text-slate-400">
              Feature
            </div>
            <div className="p-5 text-sm font-semibold text-slate-400 text-center">
              Traditional Agency
            </div>
            <div className="p-5 text-sm font-semibold text-slate-400 text-center">
              Freelancers
            </div>
            <div className="p-5 text-sm font-bold text-indigo-400 text-center flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-indigo-400 rounded-full" />
              Peakline Studio
            </div>
          </div>

          {rows.map((row, i) => (
            <motion.div
              key={row.feature}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`grid grid-cols-4 border-b border-white/5 hover:bg-white/2 transition-colors ${
                i === rows.length - 1 ? "border-b-0" : ""
              }`}
            >
              <div className="p-5 text-sm text-slate-300">{row.feature}</div>
              <div className="p-5 flex items-center justify-center">
                <Cell value={row.traditional} />
              </div>
              <div className="p-5 flex items-center justify-center">
                <Cell value={row.freelancer} />
              </div>
              <div className="p-5 flex items-center justify-center bg-indigo-500/5">
                <Cell value={row.us} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <p className="text-center text-xs text-slate-600 mt-4">
          Mixed (
          <MinusCircle className="w-3 h-3 text-yellow-500 inline" />) =
          depends heavily on the individual or scenario
        </p>
      </div>
    </section>
  );
}
