import { runDeterministicAtsAudit } from "./deterministic-rules";
import { analyzeJobMatch } from "./keyword-matcher";
import { ATSCompatibilityReport, JobMatchReport } from "./types";

export interface UnifiedAnalysisResult {
  atsAudit: ATSCompatibilityReport;
  jobMatch?: JobMatchReport;
  overallScore: number;
  probabilityBand: "LOW" | "MEDIUM" | "HIGH";
  executiveSummary: string;
}

export function runFullAnalysis(
  resumeText: string,
  options?: {
    jdText?: string;
    targetTitle?: string;
    fileName?: string;
  }
): UnifiedAnalysisResult {
  // 1. Layer 1: Deterministic ATS audit
  const atsAudit = runDeterministicAtsAudit(resumeText, {
    fileName: options?.fileName,
  });

  // 2. Layer 2 & 3: Job Match Analyzer (if JD or target title provided)
  let jobMatch: JobMatchReport | undefined;
  if (options?.jdText && options.jdText.trim().length > 30) {
    jobMatch = analyzeJobMatch(resumeText, options.jdText, options?.targetTitle);
  }

  // Combined holistic score
  let overallScore = atsAudit.overallScore;
  let probabilityBand = atsAudit.probabilityBand;

  if (jobMatch) {
    // 50% ATS technical parseability, 50% Job Match alignment
    overallScore = Math.round(atsAudit.overallScore * 0.4 + jobMatch.overallScore * 0.6);
    probabilityBand =
      overallScore >= 85 ? "HIGH" : overallScore >= 65 ? "MEDIUM" : "LOW";
  }

  const executiveSummary = jobMatch
    ? `Your resume earned an ATS Technical Compatibility score of ${atsAudit.overallScore}/100 and a Job Match score of ${jobMatch.overallScore}/100. Shortlist probability is rated ${probabilityBand}.`
    : `Your resume scored ${atsAudit.overallScore}/100 for ATS Technical Compatibility. ${atsAudit.issues.length} areas for optimization were identified.`;

  return {
    atsAudit,
    jobMatch,
    overallScore,
    probabilityBand,
    executiveSummary,
  };
}
