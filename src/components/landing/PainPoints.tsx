"use client";

import { Brain, Target, Zap, MessageCircle } from "lucide-react";

const PAIN_POINTS = [
  {
    icon: Brain,
    text: "Am I even learning the right things?",
  },
  {
    icon: Target,
    text: "I don't know what to focus on next",
  },
  {
    icon: Zap,
    text: "I start things but never finish",
  },
  {
    icon: MessageCircle,
    text: "Everyone else seems to have it figured out",
  },
];

export function PainPoints() {
  return (
    <section
      id="pain-points"
      className="relative px-6 py-20 overflow-hidden text-white border-y border-teal-900/30 dark:border-teal-500/20"
      style={{
        background:
          "radial-gradient(ellipse 100% 80% at 50% 20%, rgba(13, 148, 136, 0.22) 0%, transparent 50%), radial-gradient(ellipse 80% 60% at 80% 90%, rgba(13, 148, 136, 0.15) 0%, transparent 45%), linear-gradient(180deg, #1f2937 0%, #111827 50%, #0f172a 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4">
          Sound familiar?
        </h2>
        <p className="text-zinc-300 text-center mb-12 max-w-xl mx-auto">
          You're not alone. This is what it feels like when you're stuck.
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          {PAIN_POINTS.map(({ icon: Icon, text }, i) => (
            <div
              key={i}
              className="flex items-center gap-4 p-5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-teal-500/40 hover:bg-white/10 transition-all duration-300 group"
              style={{
                animation: `fade-in-up 0.6s ease-out ${i * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center text-teal-400 group-hover:bg-teal-500/30 transition-colors">
                <Icon className="w-6 h-6" strokeWidth={2} />
              </div>
              <p className="text-zinc-100 font-medium">{text}</p>
            </div>
          ))}
        </div>

        <p className="text-center mt-12 text-teal-300 font-semibold">
          We help you get unstuck. No judgment. Just direction.
        </p>
      </div>
    </section>
  );
}
