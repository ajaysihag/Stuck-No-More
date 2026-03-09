"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserCircle, GraduationCap, BookOpen, FolderGit2, MessageCircle, Mail } from "lucide-react";
import { CustomSelect } from "@/components/ui/CustomSelect";
import type { DiagnosisFormData, StudentStatus } from "@/types";

const STATUS_OPTIONS: { value: StudentStatus; label: string }[] = [
  { value: "final_year", label: "Final year student" },
  { value: "graduate", label: "Fresh graduate" },
];

const MONTH_OPTIONS = Array.from({ length: 24 }, (_, i) => ({
  value: i + 1,
  label: i + 1 === 1 ? "1 month" : `${i + 1} months`,
}));

const HOUR_OPTIONS = Array.from({ length: 41 }, (_, i) => ({
  value: i,
  label: i === 0 ? "Less than 1" : `${i} hours`,
}));

const INITIAL: DiagnosisFormData = {
  status: "final_year",
  degree: "",
  branch: "",
  learningNow: "",
  learningSinceMonths: 3,
  hoursPerWeek: 10,
  hasProjects: false,
  projectLinks: "",
  biggestConfusion: "",
  hardestThingNow: "",
};

const INPUT_CLASS =
  "w-full px-4 py-3.5 text-[15px] bg-zinc-50/80 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-600 rounded-xl focus:outline-none focus:border-teal-500 focus:ring-3 focus:ring-teal-500/20 focus:bg-white dark:focus:bg-zinc-800 transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-500 text-zinc-900 dark:text-zinc-100";
const LABEL_CLASS = "block text-sm font-semibold text-zinc-800 dark:text-zinc-200 mb-2";

export function DiagnosisForm() {
  const router = useRouter();
  const [form, setForm] = useState<DiagnosisFormData>(INITIAL);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = <K extends keyof DiagnosisFormData>(key: K, value: DiagnosisFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong");
      }

      const { reportId } = await res.json();
      router.push(`/report/${reportId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm font-medium">
          {error}
        </div>
      )}

      {/* Section: Status */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-700/80 shadow-sm hover:shadow-md hover:border-teal-100 dark:hover:border-teal-800/50 transition-all duration-200">
        <label className={`${LABEL_CLASS} flex items-center gap-2`}>
          <UserCircle className="w-4 h-4 text-teal-500" />
          Your status
        </label>
        <div className="flex gap-3">
          {STATUS_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                form.status === opt.value
                  ? "border-teal-500 bg-teal-50 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300 shadow-sm"
                  : "border-zinc-200 dark:border-zinc-600 hover:border-teal-200 dark:hover:border-teal-700 hover:bg-teal-50/30 dark:hover:bg-teal-900/20 text-zinc-600 dark:text-zinc-400"
              }`}
            >
              <input
                type="radio"
                name="status"
                value={opt.value}
                checked={form.status === opt.value}
                onChange={() => update("status", opt.value)}
                className="sr-only"
              />
              <span className="font-medium text-sm">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Section: Education */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-700/80 shadow-sm hover:shadow-md hover:border-teal-100 dark:hover:border-teal-800/50 transition-all duration-200">
        <div className="flex items-center gap-2 mb-4">
          <GraduationCap className="w-5 h-5 text-teal-500" />
          <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Education
          </h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={LABEL_CLASS}>Degree</label>
            <input
              type="text"
              placeholder="e.g. B.Tech, B.Sc, MCA"
              value={form.degree}
              onChange={(e) => update("degree", e.target.value)}
              required
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>Branch</label>
            <input
              type="text"
              placeholder="e.g. CSE, IT, ECE"
              value={form.branch}
              onChange={(e) => update("branch", e.target.value)}
              required
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>

      {/* Section: Learning */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-700/80 shadow-sm hover:shadow-md hover:border-teal-100 dark:hover:border-teal-800/50 transition-all duration-200">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-5 h-5 text-teal-500" />
          <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            What you're learning
          </h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className={LABEL_CLASS}>What are you learning right now?</label>
            <input
              type="text"
              placeholder="e.g. React, DSA, Node.js, ML basics"
              value={form.learningNow}
              onChange={(e) => update("learningNow", e.target.value)}
              required
              className={INPUT_CLASS}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>Since how long?</label>
              <CustomSelect
                options={MONTH_OPTIONS}
                value={form.learningSinceMonths}
                onChange={(v) => update("learningSinceMonths", Number(v))}
                placeholder="Select duration"
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Hours per week (average)</label>
              <CustomSelect
                options={HOUR_OPTIONS}
                value={form.hoursPerWeek}
                onChange={(v) => update("hoursPerWeek", Number(v))}
                placeholder="Select hours"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section: Projects */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-700/80 shadow-sm hover:shadow-md hover:border-teal-100 dark:hover:border-teal-800/50 transition-all duration-200">
        <div className="flex items-center gap-2 mb-4">
          <FolderGit2 className="w-5 h-5 text-teal-500" />
          <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Projects
          </h3>
        </div>
        <label
          className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
            form.hasProjects
              ? "border-teal-500 bg-teal-50 dark:bg-teal-900/40 shadow-sm"
              : "border-zinc-200 dark:border-zinc-600 hover:border-teal-200 dark:hover:border-teal-700 hover:bg-teal-50/30 dark:hover:bg-teal-900/20"
          }`}
        >
          <span className="relative mt-0.5 flex-shrink-0">
            <input
              type="checkbox"
              checked={form.hasProjects}
              onChange={(e) => update("hasProjects", e.target.checked)}
              className="peer sr-only"
            />
            <span className="block w-4 h-4 rounded-full border-2 border-zinc-300 peer-checked:border-teal-500 peer-checked:bg-teal-500 peer-focus-visible:ring-2 peer-focus-visible:ring-teal-500 peer-focus-visible:ring-offset-2 transition-all duration-200 peer-checked:[box-shadow:inset_0_0_0_5px_white]" />
          </span>
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            I have built at least one project (deployed or on GitHub)
          </span>
        </label>
        {form.hasProjects && (
          <input
            type="url"
            placeholder="Link(s) to your project(s)"
            value={form.projectLinks || ""}
            onChange={(e) => update("projectLinks", e.target.value)}
            className={`${INPUT_CLASS} mt-3`}
          />
        )}
      </div>

      {/* Section: Honest answers */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-700/80 shadow-sm hover:shadow-md hover:border-teal-100 dark:hover:border-teal-800/50 transition-all duration-200">
        <div className="flex items-center gap-2 mb-4">
          <MessageCircle className="w-5 h-5 text-teal-500" />
          <h3 className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            The real stuff
          </h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className={LABEL_CLASS}>
              What's your biggest confusion or fear right now?
            </label>
            <textarea
              placeholder="e.g. Am I learning the right things? Will I get a job? I feel like an impostor..."
              value={form.biggestConfusion}
              onChange={(e) => update("biggestConfusion", e.target.value)}
              required
              rows={3}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>What feels hardest to you right now?</label>
            <textarea
              placeholder="e.g. DSA problems, building projects, staying consistent, interviews..."
              value={form.hardestThingNow}
              onChange={(e) => update("hardestThingNow", e.target.value)}
              required
              rows={3}
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </div>

      {/* Section: Email (optional) */}
      <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-700/80 shadow-sm hover:shadow-md hover:border-teal-100 dark:hover:border-teal-800/50 transition-all duration-200">
        <label className={`${LABEL_CLASS} flex items-center gap-2`}>
          <Mail className="w-4 h-4 text-teal-500 flex-shrink-0" />
          <span>
            Email <span className="font-normal text-zinc-500 dark:text-zinc-400">(optional — for your report link)</span>
          </span>
        </label>
        <input
          type="email"
          placeholder="your@email.com"
          value={form.email || ""}
          onChange={(e) => update("email", e.target.value)}
          className={INPUT_CLASS}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all shadow-lg shadow-teal-900/10 hover:shadow-xl hover:shadow-teal-900/15 cursor-pointer"
      >
        {isSubmitting ? "Analysing..." : "Get my diagnosis"}
      </button>
    </form>
  );
}
