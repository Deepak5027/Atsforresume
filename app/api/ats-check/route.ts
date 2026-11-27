import { NextRequest, NextResponse } from "next/server";
import { parseResumeBuffer } from "@/lib/parsing";
import { runFullAnalysis } from "@/lib/scoring/engine";

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";

    let resumeText = "";
    let fileName = "resume";
    let fileType = "txt";
    let jdText = "";
    let targetTitle = "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file") as File | null;
      const rawTextInput = formData.get("rawText") as string | null;
      jdText = (formData.get("jdText") as string) || "";
      targetTitle = (formData.get("targetTitle") as string) || "";

      if (file) {
        // Enforce 5MB limit
        if (file.size > 5 * 1024 * 1024) {
          return NextResponse.json(
            { error: "File exceeds 5MB size limit." },
            { status: 400 }
          );
        }

        fileName = file.name;
        fileType = file.type || file.name.split(".").pop() || "txt";
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const parsed = await parseResumeBuffer(buffer, fileType);
        resumeText = parsed.text;
      } else if (rawTextInput) {
        resumeText = rawTextInput;
      }
    } else {
      const body = await req.json();
      resumeText = body.rawText || "";
      jdText = body.jdText || "";
      targetTitle = body.targetTitle || "";
    }

    if (!resumeText || resumeText.trim().length < 20) {
      return NextResponse.json(
        { error: "No readable resume content provided. Please upload a valid PDF, DOCX, or paste resume text." },
        { status: 400 }
      );
    }

    const result = runFullAnalysis(resumeText, {
      jdText: jdText || undefined,
      targetTitle: targetTitle || undefined,
      fileName,
    });

    return NextResponse.json({
      success: true,
      data: result,
      meta: {
        fileName,
        fileType,
        textLength: resumeText.length,
        wordCount: resumeText.split(/\s+/).filter(Boolean).length,
      },
    });
  } catch (error: any) {
    console.error("ATS Check error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to process resume analysis." },
      { status: 500 }
    );
  }
}
