"use client";

import Link from "next/link";
import { FileQuestion, Sparkles, Calendar, ArrowRight } from "lucide-react";

const steps = [
  {
    step: 1,
    title: "Answer 10 questions",
    description:
      "Takes 5–7 minutes. We ask only what matters: what you're learning, how long, if you've built anything, and what confuses you most.",
    icon: FileQuestion,
  },
  {
    step: 2,
    title: "Get your diagnosis",
    description:
      "Our logic-based engine classifies your situation into one of five states. You'll know exactly where you stand—no sugar-coating.",
    icon: Sparkles,
  },
  {
    step: 3,
    title: "Get clarity + plan",
    description:
      "Honest feedback, a verdict (continue / narrow focus / switch), what to stop, what to do next, and a 30-day action plan.",
    icon: Calendar,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative px-6 py-24 overflow-hidden bg-white dark:bg-transparent border-t border-zinc-200/80 dark:border-zinc-700/60"
    >
      {/* Dark mode: same as hero section */}
      <div
        className="absolute inset-0 -z-10 hidden dark:block"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(13, 148, 136, 0.12) 0%, transparent 55%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(13, 148, 136, 0.06) 0%, transparent 50%), var(--background)",
        }}
      />
      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-3">How it works</h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
            Simple. No AI fluff. No courses. Just direction.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20 md:gap-10">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="relative"
                style={{
                  animation: `fade-in-up 0.6s ease-out ${i * 0.15}s forwards`,
                  opacity: 0,
                }}
              >
                <div className="group h-full flex flex-col p-8 rounded-2xl bg-white/80 dark:bg-zinc-800/70 backdrop-blur-sm border border-zinc-200/90 dark:border-zinc-700/70 shadow-sm hover:shadow-2xl hover:shadow-teal-500/5 dark:hover:shadow-teal-500/5 hover:border-teal-400/60 dark:hover:border-teal-500/50 transition-all duration-300 hover:-translate-y-1">
                  {/* Step number - top left */}
                  <span className="absolute top-6 right-6 text-4xl font-black text-teal-100 dark:text-teal-900/50">
                    {s.step}
                  </span>
                  {/* Icon - hero */}
                  <div className="w-16 h-16 rounded-2xl bg-teal-500 flex items-center justify-center text-white mb-6 shadow-lg shadow-teal-500/25 group-hover:scale-105 group-hover:shadow-teal-500/30 transition-all duration-300">
                    <Icon className="w-8 h-8" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">{s.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-[15px] leading-relaxed flex-1">{s.description}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:flex absolute top-1/2 -right-5 -translate-y-1/2 text-teal-300 dark:text-teal-600">
                    <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Take the first step - CTA */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-100/80 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300 text-sm font-medium mb-6 border border-teal-200/50 dark:border-teal-800/50">
            <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            Take the first step
          </div>
          <h3 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            Ready to get unstuck?
          </h3>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
            It takes 5 minutes. No sign-up. Just honest answers—and a clear path forward.
          </p>
          <Link
            href="/diagnose"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-teal-600 hover:bg-teal-500 dark:bg-teal-500 dark:hover:bg-teal-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-teal-900/15 dark:shadow-teal-900/30 hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
          >
            I'm stuck — help me
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
