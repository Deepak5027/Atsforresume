import { NextRequest, NextResponse } from "next/server";
import { analyzeJobMatch } from "@/lib/scoring/keyword-matcher";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { resumeText, jdText, targetTitle } = body;

    if (!resumeText || resumeText.trim().length < 30) {
      return NextResponse.json(
        { error: "Resume text must be provided (at least 30 characters)." },
        { status: 400 }
      );
    }

    if (!jdText || jdText.trim().length < 30) {
      return NextResponse.json(
        { error: "Job description text must be provided (at least 30 characters)." },
        { status: 400 }
      );
    }

    const report = analyzeJobMatch(resumeText, jdText, targetTitle);

    return NextResponse.json({
      success: true,
      data: report,
    });
  } catch (error: any) {
    console.error("Job Match error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to analyze job match." },
      { status: 500 }
    );
  }
}
