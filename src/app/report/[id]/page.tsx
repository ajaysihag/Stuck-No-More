import { notFound } from "next/navigation";
import { Navbar } from "@/components/shared/Navbar";
import { ReportContent } from "@/components/report/ReportContent";
import { Paywall } from "@/components/report/Paywall";
import { ReportPDFButton } from "@/components/report/ReportPDFButton";
import { prisma } from "@/lib/db";
import { FileText, Download, Shield, Sparkles } from "lucide-react";
import { SidebarCard } from "@/components/shared/SidebarCard";

async function getReport(id: string) {
  const report = await prisma.report.findUnique({
    where: { id },
    include: { user: true },
  });
  if (!report) return null;
  return {
    id: report.id,
    state: report.state,
    verdict: report.verdict,
    honestFeedback: report.honestFeedback,
    stopDoing: JSON.parse(report.stopDoing) as string[],
    doNext: JSON.parse(report.doNext) as string[],
    actionPlan: JSON.parse(report.actionPlan),
    checkpointStatement: report.checkpointStatement,
    isPaid: report.isPaid,
    createdAt: report.createdAt,
    user: {
      degree: report.user.degree,
      branch: report.user.branch,
      learningNow: report.user.learningNow,
    },
  };
}

export default async function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const report = await getReport(id);

  if (!report) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <div
        className="fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 15% 15%, rgba(13, 148, 136, 0.09) 0%, transparent 45%), radial-gradient(ellipse 80% 60% at 85% 25%, rgba(13, 148, 136, 0.07) 0%, transparent 45%), radial-gradient(ellipse 70% 50% at 85% 85%, rgba(13, 148, 136, 0.05) 0%, transparent 50%), var(--background)",
        }}
      />
      <Navbar
        backLink={!report.isPaid}
        rightContent={
          report.isPaid ? <ReportPDFButton report={report} /> : undefined
        }
      />
      <main className="flex-1 px-4 sm:px-6 lg:px-8 pt-32 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="lg:grid lg:grid-cols-[1fr_320px] lg:gap-12 xl:gap-16 items-start">
            {/* Report column */}
            <div>
              <div className="mb-12">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-100/80 dark:border-teal-800/50 mb-5">
                  <FileText className="w-4 h-4" />
                  Your results
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                  Your clarity <span className="text-teal-600 dark:text-teal-400">report</span>
                </h1>
                <p className="mt-3 text-zinc-500 dark:text-zinc-400 max-w-xl">
                  Honest feedback and a clear path forward.
                </p>
              </div>

              <div className="space-y-6">
                <ReportContent
                  state={report.state}
                  verdict={report.verdict}
                  honestFeedback={report.honestFeedback}
                  stopDoing={report.stopDoing}
                  doNext={report.doNext}
                  actionPlan={report.actionPlan}
                  checkpointStatement={report.checkpointStatement}
                  isPaid={report.isPaid}
                />

                {!report.isPaid && (
                  <div className="mt-10">
                    <Paywall reportId={id} amount={299} />
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar - same card as diagnosis page, different content */}
            <aside className="mt-12 lg:mt-32 lg:sticky lg:top-32">
              <SidebarCard
                title={report.isPaid ? "Report unlocked" : "What's in the full report"}
                items={
                  report.isPaid
                    ? [
                        {
                          title: "PDF ready",
                          description: "Your full report with 30-day plan. Download from above.",
                        },
                        {
                          title: "Full action plan",
                          description: "4-week breakdown with specific tasks.",
                        },
                        {
                          title: "Progress checkpoint",
                          description: "Clear milestone to hit in 30 days.",
                        },
                      ]
                    : [
                        {
                          title: "4-week action plan",
                          description: "Weekly focus and specific tasks.",
                        },
                        {
                          title: "Progress checkpoint",
                          description: "Clear 30-day milestone.",
                        },
                        {
                          title: "PDF download",
                          description: "Keep it for reference.",
                        },
                      ]
                }
                footerItems={
                  report.isPaid
                    ? [
                        { icon: Download, text: "Download PDF anytime" },
                        { icon: Shield, text: "Keep for future reference" },
                        { icon: Sparkles, text: "Share with mentors if you like" },
                      ]
                    : [
                        { icon: Shield, text: "₹299 one-time" },
                        { icon: Sparkles, text: "No subscription" },
                        { icon: Download, text: "Instant access" },
                      ]
                }
              />
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
