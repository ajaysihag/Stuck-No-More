import { NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { ReportPDFDocument } from "@/components/report/ReportPDFDocument";
import React from "react";

export async function POST(request: Request) {
  try {
    const report = await request.json();

    if (
      !report.state ||
      !report.verdict ||
      !report.honestFeedback ||
      !report.stopDoing ||
      !report.doNext ||
      !report.actionPlan ||
      !report.checkpointStatement
    ) {
      return NextResponse.json(
        { error: "Invalid report data" },
        { status: 400 }
      );
    }

    const element = React.createElement(ReportPDFDocument, { report });
    // ReportPDFDocument returns <Document> - valid for renderToBuffer
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const pdfBuffer = await renderToBuffer(element as any);

    return new NextResponse(pdfBuffer as unknown as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="stuck-no-more-report.pdf"`,
      },
    });
  } catch (err) {
    console.error("PDF generation error:", err);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
