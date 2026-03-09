"use client";

import Link from "next/link";
import { HelpCircle, Compass, ArrowRight, Heart } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden">
      {/* Floating decorative icons - emotional atmosphere */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[18%] left-[8%] text-teal-200/50 dark:text-teal-600/30 animate-float">
          <HelpCircle className="w-14 h-14" strokeWidth={1.5} />
        </div>
        <div className="absolute top-[55%] right-[12%] text-teal-200/40 dark:text-teal-600/25 animate-float-slow">
          <Compass className="w-12 h-12" strokeWidth={1.5} />
        </div>
        <div className="absolute top-[40%] left-[5%] w-3 h-3 rounded-full bg-teal-400/40 animate-pulse-soft" />
        <div className="absolute top-[70%] right-[8%] w-2 h-2 rounded-full bg-teal-400/30 animate-pulse-soft" style={{ animationDelay: "0.5s" }} />
      </div>

      <div className="px-6 pt-20 pb-28">
        <div className="max-w-3xl mx-auto text-center">
          <span
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-teal-50 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 border border-teal-100/80 dark:border-teal-800/50 mb-8 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            <Compass className="w-4 h-4 animate-wiggle" strokeWidth={2} />
            From confusion to clarity ✨
          </span>

          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-100 leading-[1.15] tracking-tight mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Working hard but still{" "}
            <span className="text-teal-600 dark:text-teal-400 relative inline-block">
              confused?
              <HelpCircle className="absolute -top-2 -right-8 w-6 h-6 text-teal-500/60 hidden lg:inline animate-pulse-soft" strokeWidth={2} />
            </span>
          </h1>

          <p
            className="text-xl sm:text-2xl text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-2xl mx-auto font-normal animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            You're putting in the hours. You're learning.{" "}
            <span className="text-zinc-700 dark:text-zinc-300 font-medium">But you don't know</span> if you're on the
            right path—or what to do next.
          </p>

          <p
            className="text-lg text-zinc-500 dark:text-zinc-400 mb-10 max-w-xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.35s" }}
          >
            Get honest feedback, a clear verdict, and a 30-day plan. No motivation fluff.{" "}
            <span className="text-teal-600 dark:text-teal-400 font-medium">Just clarity.</span>
          </p>

          <div
            className="animate-fade-in-up group"
            style={{ animationDelay: "0.45s" }}
          >
            <Link
              href="/diagnose"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-teal-900/15 hover:shadow-xl hover:shadow-teal-900/20 hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98] group cursor-pointer"
            >
              I'm stuck — help me
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <p
            className="mt-6 text-sm text-zinc-500 dark:text-zinc-400 animate-fade-in-up flex items-center justify-center gap-2 flex-wrap"
            style={{ animationDelay: "0.55s" }}
          >
            <span>Takes 5–7 minutes</span>
            <span className="text-teal-400/60">•</span>
            <span>No sign-up required</span>
            <span className="text-teal-400/60">•</span>
            <span>Free diagnosis 🎯</span>
          </p>
        </div>
      </div>
    </section>
  );
}
