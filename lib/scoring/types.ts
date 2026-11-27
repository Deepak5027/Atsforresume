import { z } from "zod";

export type IssueSeverity = "critical" | "warning" | "tip";

export interface ScoringIssue {
  id: string;
  category: "parseability" | "layout" | "sections" | "contact" | "dates" | "bullets" | "skills" | "experience";
  severity: IssueSeverity;
  title: string;
  message: string;
  deduction: number;
  fixSuggestion: string;
  oneClickFixAction?: string;
}

export interface ATSCompatibilityReport {
  overallScore: number; // 0 - 100
  probabilityBand: "LOW" | "MEDIUM" | "HIGH";
  categories: {
    parseability: { score: number; maxScore: number; details: string };
    layoutSafety: { score: number; maxScore: number; details: string };
    sectionHeadings: { score: number; maxScore: number; details: string };
    contactInfo: { score: number; maxScore: number; details: string };
    dateConsistency: { score: number; maxScore: number; details: string };
    bulletQuality: { score: number; maxScore: number; details: string };
  };
  detectedHeadings: string[];
  missingCrucialHeadings: string[];
  contactDetected: {
    email?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
  };
  rawTextPreview: string; // "What the ATS sees" view
  issues: ScoringIssue[];
  metricsDensity: {
    totalBullets: number;
    bulletsWithMetrics: number;
    percentageWithMetrics: number;
  };
  pageEstimate: number;
  estimatedExperienceYears: number;
}

export interface KeywordMatchItem {
  keyword: string;
  category: "hard" | "soft" | "tool" | "certification" | "industry";
  importance: "required" | "preferred";
  status: "found" | "partial" | "missing" | "overused";
  frequencyInResume: number;
  synonymMatched?: string;
  recommendation: string;
}

export interface JobMatchReport {
  overallScore: number; // 0 - 100
  probabilityBand: "LOW" | "MEDIUM" | "HIGH";
  verdictExplanation: string;
  breakdown: {
    hardSkills: { score: number; maxScore: number; found: number; total: number };
    experienceLevel: { score: number; maxScore: number; required: string; candidate: string };
    jobTitleAlignment: { score: number; maxScore: number; candidateTitles: string[]; targetTitle: string };
    softSkills: { score: number; maxScore: number; found: number; total: number };
    educationCertifications: { score: number; maxScore: number; details: string };
    impactMetrics: { score: number; maxScore: number; details: string };
  };
  keywords: {
    found: KeywordMatchItem[];
    partial: KeywordMatchItem[];
    missing: KeywordMatchItem[];
    overused: KeywordMatchItem[];
  };
  seniorityFit: {
    targetLevel: string;
    candidateLevel: string;
    assessment: "Aligned" | "Overqualified" | "Underqualified" | "Slightly Below Target";
    notes: string;
  };
  recruiter6SecGlance: {
    topImpression: string;
    strengthsStandout: string[];
    buriedOrMissing: string[];
    skimmabilityRating: "Poor" | "Fair" | "Good" | "Excellent";
  };
  redFlags: string[];
  actionPlan: string[];
}

export const AtsScoreOutputSchema = z.object({
  overallScore: z.number().min(0).max(100),
  probabilityBand: z.enum(["LOW", "MEDIUM", "HIGH"]),
  summary: z.string(),
  issues: z.array(
    z.object({
      category: z.string(),
      severity: z.enum(["critical", "warning", "tip"]),
      title: z.string(),
      message: z.string(),
      deduction: z.number(),
      fixSuggestion: z.string(),
    })
  ),
});
