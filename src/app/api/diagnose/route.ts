import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { analyzeDiagnosis } from "@/lib/analysis-engine";
import type { DiagnosisFormData } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const data: DiagnosisFormData = {
      status: body.status || "final_year",
      degree: body.degree?.trim() || "",
      branch: body.branch?.trim() || "",
      learningNow: body.learningNow?.trim() || "",
      learningSinceMonths: parseInt(body.learningSinceMonths, 10) || 1,
      hoursPerWeek: parseInt(body.hoursPerWeek, 10) || 0,
      hasProjects: Boolean(body.hasProjects),
      projectLinks: body.projectLinks?.trim() || undefined,
      biggestConfusion: body.biggestConfusion?.trim() || "",
      hardestThingNow: body.hardestThingNow?.trim() || "",
      email: body.email?.trim() || undefined,
    };

    if (!data.degree || !data.branch || !data.learningNow || !data.biggestConfusion || !data.hardestThingNow) {
      return NextResponse.json(
        { error: "Please fill all required fields" },
        { status: 400 }
      );
    }

    const report = analyzeDiagnosis(data);

    const user = await prisma.user.create({
      data: {
        email: data.email || null,
        status: data.status,
        degree: data.degree,
        branch: data.branch,
        learningNow: data.learningNow,
        learningSinceMonths: data.learningSinceMonths,
        hoursPerWeek: data.hoursPerWeek,
        hasProjects: data.hasProjects,
        projectLinks: data.projectLinks || null,
        biggestConfusion: data.biggestConfusion,
        hardestThingNow: data.hardestThingNow,
      },
    });

    const dbReport = await prisma.report.create({
      data: {
        userId: user.id,
        state: report.state,
        verdict: report.verdict,
        honestFeedback: report.honestFeedback,
        stopDoing: JSON.stringify(report.stopDoing),
        doNext: JSON.stringify(report.doNext),
        actionPlan: JSON.stringify(report.actionPlan),
        checkpointStatement: report.checkpointStatement,
        isPaid: false, // Free diagnosis initially
      },
    });

    return NextResponse.json({
      reportId: dbReport.id,
      message: "Diagnosis complete",
    });
  } catch (err) {
    console.error("Diagnose API error:", err);
    return NextResponse.json(
      { error: "Failed to process diagnosis" },
      { status: 500 }
    );
  }
}
