"use client";

import { X, Check, ArrowRight, AlertCircle, MessageCircle, Target, Calendar } from "lucide-react";
import type { ActionPlanWeek } from "@/types";

const STATE_LABELS: Record<string, string> = {
  right_effort_wrong_direction: "Right effort, wrong direction",
  right_direction_weak_execution: "Right direction, weak execution",
  too_scattered: "Too scattered",
  too_early_to_judge: "Too early to judge",
  almost_job_ready: "Almost job-ready but lacks confidence",
};

const VERDICT_LABELS: Record<string, string> = {
  continue: "Continue",
  narrow_focus: "Narrow your focus",
  switch: "Switch approach",
};

const CARD_CLASS =
  "p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-700/80 shadow-sm hover:shadow-md hover:border-teal-100 dark:hover:border-teal-800/50 transition-all duration-200";

interface ReportContentProps {
  state: string;
  verdict: string;
  honestFeedback: string;
  stopDoing: string[];
  doNext: string[];
  actionPlan: ActionPlanWeek[];
  checkpointStatement: string;
  isPaid: boolean;
}

export function ReportContent({
  state,
  verdict,
  honestFeedback,
  stopDoing,
  doNext,
  actionPlan,
  checkpointStatement,
  isPaid,
}: ReportContentProps) {
  return (
    <div className="space-y-6">
      {/* Verdict badge */}
      <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300 font-semibold text-sm border border-teal-200/60 dark:border-teal-800/50">
        <Check className="w-4 h-4 text-teal-600" />
        {VERDICT_LABELS[verdict] || verdict}
      </div>

      {/* State */}
      <div className={CARD_CLASS}>
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle className="w-4 h-4 text-teal-500" />
          <h2 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Your diagnosis
          </h2>
        </div>
        <p className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          {STATE_LABELS[state] || state}
        </p>
      </div>

      {/* Honest feedback */}
      <div className={CARD_CLASS}>
        <div className="flex items-center gap-2 mb-3">
          <MessageCircle className="w-4 h-4 text-teal-500" />
          <h2 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            Honest feedback
          </h2>
        </div>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-[15px]">{honestFeedback}</p>
      </div>

      {/* What to stop */}
      <div className={`${CARD_CLASS} border-red-100/50 dark:border-red-900/50`}>
        <div className="flex items-center gap-2 mb-4">
          <X className="w-4 h-4 text-red-500" />
          <h2 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            What to stop
          </h2>
        </div>
        <ul className="space-y-3">
          {stopDoing.map((item, i) => (
            <li key={i} className="flex gap-3 text-zinc-700 dark:text-zinc-300">
              <span className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center flex-shrink-0 text-sm font-medium">
                ×
              </span>
              <span className="pt-0.5">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* What to do next */}
      <div className={CARD_CLASS}>
        <div className="flex items-center gap-2 mb-4">
          <ArrowRight className="w-4 h-4 text-teal-500" />
          <h2 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
            What to do next
          </h2>
        </div>
        <ul className="space-y-3">
          {doNext.map((item, i) => (
            <li key={i} className="flex gap-3 text-zinc-700 dark:text-zinc-300">
              <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center flex-shrink-0">
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              </span>
              <span className="pt-0.5">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 30-day action plan - paid only */}
      {isPaid && (
        <>
          <div className={CARD_CLASS}>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-4 h-4 text-teal-500" />
              <h2 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                30-day action plan
              </h2>
            </div>
            <div className="space-y-4">
              {actionPlan.map((week) => (
                <div
                  key={week.week}
                  className="p-4 rounded-xl bg-teal-50/50 dark:bg-teal-900/30 border border-teal-100 dark:border-teal-800/50 hover:border-teal-200 dark:hover:border-teal-700 transition-colors"
                >
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                    Week {week.week}: {week.focus}
                  </h3>
                  <ul className="space-y-2 text-zinc-700 dark:text-zinc-300 text-sm">
                    {week.tasks.map((task, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-teal-500 flex-shrink-0">•</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Checkpoint */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-teal-50 to-teal-50/80 dark:from-teal-900/30 dark:to-teal-900/20 border border-teal-200/80 dark:border-teal-800/50 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-teal-600" />
              <h2 className="text-xs font-semibold text-teal-700 uppercase tracking-wider">
                Progress checkpoint
              </h2>
            </div>
            <p className="text-teal-900 dark:text-teal-200 font-medium leading-relaxed">{checkpointStatement}</p>
          </div>
        </>
      )}

      {!isPaid && (
        <div className="p-6 rounded-2xl border-2 border-dashed border-teal-200 dark:border-teal-800 bg-teal-50/60 dark:bg-teal-900/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-800/50 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            </div>
            <div>
              <p className="font-semibold text-zinc-800 dark:text-zinc-200">
                Your 30-day action plan and progress checkpoint are ready
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                Weekly breakdown, specific tasks, and a clear milestone for 30 days. Unlock for ₹299.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
