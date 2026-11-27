export interface ParsedResumeResult {
  text: string;
  pageCount?: number;
  metadata?: {
    author?: string;
    creator?: string;
    creationDate?: string;
  };
  fileType: "pdf" | "docx" | "txt" | "unknown";
}

export async function parseResumeBuffer(
  buffer: Buffer,
  fileType: string
): Promise<ParsedResumeResult> {
  const normalizedType = fileType.toLowerCase();

  if (normalizedType.includes("pdf")) {
    try {
      // Dynamic import to avoid SSR issues
      const pdf = await import("pdf-parse");
      const pdfParse = (pdf as any).default || pdf;
      const data = await pdfParse(buffer);
      return {
        text: data.text || "",
        pageCount: data.numpages || 1,
        metadata: {
          author: data.info?.Author,
          creator: data.info?.Creator,
          creationDate: data.info?.CreationDate,
        },
        fileType: "pdf",
      };
    } catch (err) {
      console.error("PDF parse failed:", err);
      throw new Error("Failed to parse PDF. Ensure the file is not password-protected.");
    }
  }

  if (
    normalizedType.includes("docx") ||
    normalizedType.includes("wordprocessingml")
  ) {
    try {
      const mammoth = await import("mammoth");
      const result = await mammoth.extractRawText({ buffer });
      return {
        text: result.value || "",
        fileType: "docx",
      };
    } catch (err) {
      console.error("DOCX parse failed:", err);
      throw new Error("Failed to parse Word document.");
    }
  }

  // Fallback to UTF-8 plain text
  const text = buffer.toString("utf-8");
  return {
    text,
    fileType: "txt",
  };
}
