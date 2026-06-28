"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Jordan Mills",
    role: "Founder, Vertex Digital",
    avatar: "JM",
    color: "from-indigo-500 to-violet-600",
    quote:
      "I was drowning in client work and couldn't take on new business. Peakline Studio took over web delivery in week one. I've tripled my agency's revenue in 8 months without hiring a single person.",
    rating: 5,
    tag: "Web Dev Partner",
  },
  {
    name: "Priya Sharma",
    role: "CEO, Apex Growth Co.",
    avatar: "PS",
    color: "from-cyan-500 to-blue-600",
    quote:
      "My clients have no idea Peakline Studio exists — and that's exactly the point. The quality is better than what I was delivering myself. That's honestly embarrassing to admit, but here we are.",
    rating: 5,
    tag: "SEO & Ads",
  },
  {
    name: "Marcus Chen",
    role: "Director, Luminary Labs",
    avatar: "MC",
    color: "from-emerald-500 to-teal-600",
    quote:
      "We pitched AI automation to a client half-jokingly. Peakline Studio delivered a working system in 2 weeks. We renewed the client on a 12-month contract at double the rate. Game changer.",
    rating: 5,
    tag: "AI Automation",
  },
  {
    name: "Sofia Reyes",
    role: "Partner, Northstar Agency",
    avatar: "SR",
    color: "from-rose-500 to-pink-600",
    quote:
      "The communication is what separates Peakline Studio from every white-label I've used before. Slack updates, loom walkthroughs, clean handoff docs. They work like a senior internal team.",
    rating: 5,
    tag: "Full Service",
  },
  {
    name: "Alex Kim",
    role: "Founder, Pulse Marketing",
    avatar: "AK",
    color: "from-orange-500 to-amber-600",
    quote:
      "I pitched a $12k website project with zero dev capability on my team. Took the call on a Tuesday. Project brief to Peakline Studio by Wednesday. Delivered in 3 weeks. Client was stunned.",
    rating: 5,
    tag: "Web Development",
  },
  {
    name: "Rachel Torres",
    role: "MD, Blueprint Digital",
    avatar: "RT",
    color: "from-violet-500 to-purple-600",
    quote:
      "We've worked with 4 white-label providers. Peakline Studio is the only one that actually thinks strategically, not just executes tasks. It feels like a partnership, not a vendor relationship.",
    rating: 5,
    tag: "Strategy & SEO",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
            Agency Love
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            The Agencies That{" "}
            <span className="gradient-text">Scale With Us</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Don't take our word for it. Here's what happens when agencies
            remove the delivery bottleneck.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col gap-4"
            >
              {/* Quote icon */}
              <Quote className="w-6 h-6 text-indigo-400/50" />

              {/* Quote */}
              <p className="text-slate-300 text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Rating */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-3.5 h-3.5 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-white/8">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}
                >
                  {t.avatar}
                </div>
                <div className="min-w-0">
                  <p className="text-white font-semibold text-sm truncate">
                    {t.name}
                  </p>
                  <p className="text-slate-500 text-xs truncate">{t.role}</p>
                </div>
                <span className="ml-auto text-xs text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded-full whitespace-nowrap">
                  {t.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
