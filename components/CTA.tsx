"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/30 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-strong rounded-3xl p-14 border border-indigo-500/20 shadow-2xl shadow-indigo-500/10"
        >
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
            Ready to Scale?
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-4 mb-5 leading-tight">
            Stop Trading Time for Money.{" "}
            <span className="gradient-text">Start Scaling.</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10">
            Book a 30-minute discovery call. We'll map your current bottlenecks,
            show you how we'd plug in, and give you a clear picture of what's
            possible — no pitch deck, no pressure.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://cal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5 text-base"
            >
              <Calendar className="w-5 h-5" />
              Book a Discovery Call
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="mailto:hello@peaklinestudio.com"
              className="inline-flex items-center gap-2 glass text-slate-300 hover:text-white font-medium px-8 py-4 rounded-xl transition-all duration-200 hover:border-white/20 text-base"
            >
              Send Us an Email
            </a>
          </div>

          <p className="text-slate-600 text-sm mt-8">
            No commitment required. Response within 4 business hours.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
