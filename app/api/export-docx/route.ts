import { NextRequest, NextResponse } from "next/server";
import { generateDocxBuffer } from "@/lib/export/docx";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const buffer = await generateDocxBuffer(data);
    const uint8 = new Uint8Array(buffer);

    return new NextResponse(uint8, {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="${(data.personalInfo?.fullName || "resume").replace(/\s+/g, "_")}_ATS.docx"`,
      },
    });
  } catch (error: any) {
    console.error("DOCX export error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to generate DOCX document" },
      { status: 500 }
    );
  }
}
