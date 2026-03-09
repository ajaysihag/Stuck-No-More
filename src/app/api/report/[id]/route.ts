import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const report = await prisma.report.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!report) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }

    return NextResponse.json({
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
    });
  } catch (err) {
    console.error("Report API error:", err);
    return NextResponse.json(
      { error: "Failed to fetch report" },
      { status: 500 }
    );
  }
}
