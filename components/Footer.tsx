import { Zap } from "lucide-react";

const links = {
  Services: [
    "Web Development",
    "AI Automation",
    "SEO",
    "Google Ads",
    "Content Marketing",
    "CRM Automation",
    "Analytics",
    "Cold Email",
  ],
  Company: ["About", "Careers", "Blog", "Case Studies", "Press"],
  Legal: ["Privacy Policy", "Terms of Service", "NDA Template", "Security"],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/8 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white">
                Peakline<span className="text-indigo-400"> Studio</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              The white-label growth partner for ambitious agencies. We deliver
              under your brand so you can scale without limits.
            </p>
            <div className="flex gap-3 mt-6">
              {["Twitter", "LinkedIn", "YouTube"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-white font-semibold text-sm mb-4">{group}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-sm">
            © 2026 Peakline Studio LLC. All rights reserved.
          </p>
          <p className="text-slate-700 text-xs">
            Built for agencies that refuse to stop growing.
          </p>
        </div>
      </div>
    </footer>
  );
}
