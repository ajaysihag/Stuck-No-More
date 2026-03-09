"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/shared/Logo";

export function Footer() {
  return (
    <footer
      className="relative px-6 py-12 overflow-hidden text-zinc-300"
      style={{
        background:
          "radial-gradient(ellipse 100% 80% at 50% 20%, rgba(13, 148, 136, 0.22) 0%, transparent 50%), radial-gradient(ellipse 80% 60% at 80% 90%, rgba(13, 148, 136, 0.15) 0%, transparent 45%), linear-gradient(180deg, #1f2937 0%, #111827 50%, #0f172a 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo href="/" className="[&_span]:text-white" />
          <span className="text-sm text-zinc-500 hidden sm:inline">From confusion to clarity.</span>
        </div>
        <Link
          href="/diagnose"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-teal-900/20 hover:shadow-teal-900/30 cursor-pointer"
        >
          Start diagnosis
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <p className="max-w-4xl mx-auto mt-6 pt-6 border-t border-white/10 text-center text-sm text-zinc-400">
        Honest direction when you&apos;re stuck. No fluff. Just clarity.
      </p>
    </footer>
  );
}
