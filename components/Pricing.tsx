"use client";

import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, Zap } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "1,997",
    period: "/mo",
    description: "For agencies just starting to delegate fulfillment.",
    features: [
      "Up to 3 active client projects",
      "Web design & development",
      "Basic SEO (on-page)",
      "Monthly reporting",
      "Slack communication",
      "5-day delivery SLA",
      "White-label branding",
    ],
    cta: "Get Started",
    popular: false,
    color: "border-white/10",
    ctaStyle:
      "bg-white/8 hover:bg-white/12 text-white border border-white/10",
  },
  {
    name: "Growth",
    price: "4,497",
    period: "/mo",
    description:
      "For growing agencies ready to scale without limits.",
    features: [
      "Up to 10 active client projects",
      "Full web design & dev",
      "SEO + Google Ads management",
      "Content marketing (4 posts/mo)",
      "CRM setup & automation",
      "Weekly strategy calls",
      "3-day delivery SLA",
      "Priority support",
      "White-label everything",
    ],
    cta: "Start Scaling",
    popular: true,
    color: "border-indigo-500/50",
    ctaStyle:
      "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description:
      "For established agencies with high volume and specific needs.",
    features: [
      "Unlimited active projects",
      "Dedicated account team",
      "Full-stack service suite",
      "AI automation included",
      "Analytics dashboards",
      "Cold email outreach",
      "Same-day SLA available",
      "Custom integrations",
      "Executive reporting",
    ],
    cta: "Book a Call",
    popular: false,
    color: "border-white/10",
    ctaStyle:
      "bg-white/8 hover:bg-white/12 text-white border border-white/10",
  },
];

const faqs = [
  {
    q: "Do my clients ever find out about Scalehaus?",
    a: "Never. Every deliverable, email, and document carries your branding. We sign NDAs and operate completely in the background. To your clients, it's all you.",
  },
  {
    q: "How quickly can you onboard my agency?",
    a: "Most agencies are operational within 48 hours of signing. We have a streamlined onboarding process that gets your first project into delivery within the first week.",
  },
  {
    q: "What if I don't like the work?",
    a: "We offer unlimited revisions until you're happy. If we fundamentally fail to deliver, we'll refund that project. It hasn't happened yet, but the guarantee stands.",
  },
  {
    q: "Can I scale up and down month to month?",
    a: "Yes. You can upgrade, downgrade, or pause your plan with 14 days notice. We're not trying to lock you in — we'd rather earn your business every month.",
  },
  {
    q: "Do you work with all types of agencies?",
    a: "We work best with digital marketing, web design, and growth agencies. If your clients buy services we offer, we're a fit. Book a call and we'll tell you honestly.",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
            Transparent Pricing
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Pay for Delivery.{" "}
            <span className="gradient-text">Not Potential.</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            No hourly surprises. No hidden fees. Flat monthly rates so you can
            price your retainers with confidence.
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid lg:grid-cols-3 gap-6 mb-24">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative glass rounded-2xl p-8 border ${plan.color} ${
                plan.popular ? "shadow-xl shadow-indigo-500/15" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 text-xs font-bold text-white bg-indigo-600 px-4 py-1.5 rounded-full shadow-lg shadow-indigo-500/30">
                    <Zap className="w-3 h-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">
                  {plan.name}
                </h3>
                <p className="text-slate-500 text-sm mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  {plan.price !== "Custom" && (
                    <span className="text-slate-500 text-lg">$</span>
                  )}
                  <span className="text-4xl font-bold text-white">
                    {plan.price}
                  </span>
                  <span className="text-slate-500 text-sm">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-sm text-slate-300">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 ${plan.ctaStyle}`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-10">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.details
                key={faq.q}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl border border-white/10 group open:border-indigo-500/30 transition-colors"
              >
                <summary className="p-5 text-white font-medium cursor-pointer list-none flex items-center justify-between text-sm select-none">
                  {faq.q}
                  <span className="text-slate-500 group-open:rotate-45 transition-transform text-xl leading-none shrink-0 ml-4">
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-slate-400 text-sm leading-relaxed">
                  {faq.a}
                </p>
              </motion.details>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
