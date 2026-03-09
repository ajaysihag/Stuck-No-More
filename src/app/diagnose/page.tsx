import { Navbar } from "@/components/shared/Navbar";
import { DiagnosisForm } from "@/components/diagnosis/DiagnosisForm";
import { SidebarCard } from "@/components/shared/SidebarCard";
import { Shield, Sparkles, Clock, Compass } from "lucide-react";

export default function DiagnosePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      {/* Full-bleed gradient - fills left/right empty space */}
      <div
        className="fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 20% 30%, rgba(13, 148, 136, 0.08) 0%, transparent 50%), radial-gradient(ellipse 60% 40% at 80% 70%, rgba(13, 148, 136, 0.06) 0%, transparent 50%), var(--background)",
        }}
      />
      <Navbar backLink />
      <main className="flex-1 px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="lg:grid lg:grid-cols-[1fr_320px] lg:gap-12 xl:gap-16 items-start">
            {/* Form column */}
            <div>
              <div className="mb-10">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-100/80 dark:border-teal-800/50 mb-5">
                  <Compass className="w-4 h-4" />
                  Step 1: Tell us about you
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight mb-3">
                  Your <span className="text-teal-600 dark:text-teal-400">diagnosis</span>
                </h1>
                <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed">
                  Honest answers = better feedback. Takes 5–7 minutes.
                </p>
              </div>
              <DiagnosisForm />
            </div>

            {/* Sidebar - uses the right-side space */}
            <aside className="mt-12 lg:mt-32 lg:sticky lg:top-32">
              <SidebarCard
                title="What happens next"
                items={[
                  {
                    title: "Instant analysis",
                    description: "We analyse your answers and your state.",
                  },
                  {
                    title: "Clear verdict",
                    description: "Honest feedback and what to stop/do.",
                  },
                  {
                    title: "30-day plan",
                    description: "Actionable steps tailored to you.",
                  },
                ]}
                footerItems={[
                  { icon: Clock, text: "5–7 minutes" },
                  { icon: Shield, text: "Privacy-first, no spam" },
                  { icon: Sparkles, text: "Free diagnosis" },
                ]}
              />
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
