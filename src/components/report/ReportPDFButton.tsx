"use client";

import { useState } from "react";
import { Download } from "lucide-react";

interface ReportPDFButtonProps {
  report: {
    state: string;
    verdict: string;
    honestFeedback: string;
    stopDoing: string[];
    doNext: string[];
    actionPlan: { week: number; focus: string; tasks: string[] }[];
    checkpointStatement: string;
    user?: { degree: string; branch: string; learningNow: string };
  };
}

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

export function ReportPDFButton({ report }: ReportPDFButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/report/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(report),
      });
      if (!res.ok) throw new Error("PDF generation failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `stuck-no-more-report-${Date.now()}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // Fallback: open PDF in new tab via API
      window.open(`/api/report/pdf?data=${encodeURIComponent(JSON.stringify(report))}`, "_blank");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={isGenerating}
      className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-teal-600 hover:text-teal-700 hover:bg-teal-50 rounded-xl transition-colors disabled:opacity-60 border border-teal-200 cursor-pointer"
    >
      <Download className="w-4 h-4" />
      {isGenerating ? "Generating PDF..." : "Download PDF"}
    </button>
  );
}
