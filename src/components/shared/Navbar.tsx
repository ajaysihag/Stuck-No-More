"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ArrowRight, ArrowLeft, Compass } from "lucide-react";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

interface NavbarProps {
  /** Show back link instead of CTA (e.g. on diagnose page) */
  backLink?: boolean;
  /** Right side content - overrides default CTA */
  rightContent?: React.ReactNode;
  /** Show nav links (How it works, etc.) - for home page */
  showNavLinks?: boolean;
}

export function Navbar({ backLink, rightContent, showNavLinks }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      <div className="mx-4 mt-3 mb-0">
        <nav className="max-w-5xl mx-auto flex items-center justify-between gap-6 px-6 py-4 rounded-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-700/50 shadow-sm shadow-zinc-200/30 dark:shadow-zinc-900/30">
          {/* Logo + tagline */}
          <div className="flex items-center gap-5">
            <Logo href="/" />
            <div className="hidden sm:block h-5 w-px bg-gradient-to-b from-transparent via-zinc-200 dark:via-zinc-600 to-transparent" aria-hidden />
            <span className="hidden md:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium text-teal-700 dark:text-teal-300 bg-teal-50/80 dark:bg-teal-900/30 border border-teal-100/80 dark:border-teal-800/50">
              <Compass className="w-3.5 h-3.5 text-teal-500" />
              From confusion to clarity
            </span>
          </div>

          {/* Center nav links - home only */}
          {showNavLinks && (
            <div className="hidden lg:flex items-center gap-1 flex-1 justify-center max-w-md">
              <button
                type="button"
                onClick={() => scrollToSection("how-it-works")}
                className="px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-teal-700 dark:hover:text-teal-400 hover:bg-teal-50/60 dark:hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                How it works
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("pain-points")}
                className="px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-teal-700 dark:hover:text-teal-400 hover:bg-teal-50/60 dark:hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                For students
              </button>
            </div>
          )}

          {/* Right side */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {rightContent ?? (
              backLink ? (
                <Link
                  href="/"
                  className="group inline-flex items-center gap-1.5 sm:gap-2.5 px-3 py-2 sm:px-4 sm:py-2.5 text-sm font-medium text-teal-700 dark:text-teal-300 bg-teal-50/80 dark:bg-teal-900/30 hover:bg-teal-100/80 dark:hover:bg-teal-800/40 rounded-xl border border-teal-100/80 dark:border-teal-800/50 hover:border-teal-200 dark:hover:border-teal-700 transition-all duration-200 shadow-sm shadow-teal-900/5 cursor-pointer shrink-0"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0 text-teal-600 group-hover:-translate-x-0.5 transition-transform" />
                  <span className="sm:hidden">Back</span>
                  <span className="hidden sm:inline">Back to home</span>
                </Link>
              ) : (
                <Link
                  href="/diagnose"
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-5 sm:py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-sm shadow-teal-900/10 hover:shadow-md hover:shadow-teal-900/15 text-sm cursor-pointer shrink-0"
                >
                  <span className="sm:hidden">Start</span>
                  <span className="hidden sm:inline">Start diagnosis</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              )
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
