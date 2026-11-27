/**
 * ResumeIQ - Central Brand & Site Configuration
 * 
 * Changing brand name, domain, slogans, logos, and business defaults
 * across the entire application only requires modifying this single file.
 */

export const BRAND_CONFIG = {
  // Brand Identity
  name: "ResumeIQ",
  legalName: "ResumeIQ Technologies Inc.",
  shortName: "ResumeIQ",
  domain: "resumeiq.ai",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://resumeiq.ai",
  tagline: "Get Shortlisted with Honest, AI-Powered ATS Optimization",
  description: 
    "Verify ATS compatibility, match your resume against real job descriptions with semantic gap analysis, and optimize without AI hallucinations.",
  keywords: [
    "ATS resume checker",
    "resume optimizer",
    "ATS compatibility score",
    "job match analyzer",
    "tailor resume to job description",
    "ATS friendly resume builder",
  ],
  supportEmail: "support@resumeiq.ai",
  
  // Brand Visuals
  logo: {
    symbol: "IQ",
    text: "ResumeIQ",
    accentColor: "#2563EB", // Primary blue
  },

  // Honesty Principles
  honestyGuarantee: {
    noFakeScores: true,
    disclaimer: 
      "ResumeIQ calculates an ATS Compatibility Score and a Job Match Score based on real-world parsing standards and job requirements. We never promise a fake '100% ATS guarantee' because legitimate employer hiring workflows always involve human recruiters and diverse screening criteria.",
  },

  // Scoring Weights Configuration (Editable globally)
  scoring: {
    atsCompatibilityWeights: {
      parseability: 0.20,
      layoutSafety: 0.25,
      sectionHeadings: 0.15,
      contactInfo: 0.15,
      dateConsistency: 0.10,
      bulletQuality: 0.15,
    },
    jobMatchWeights: {
      hardSkills: 0.35,
      experienceLevel: 0.20,
      jobTitleAlignment: 0.15,
      softSkills: 0.10,
      educationCertifications: 0.10,
      impactMetrics: 0.10,
    },
    probabilityThresholds: {
      high: 85,
      medium: 65,
    },
    stuffingWarningThresholdPercent: 3.5, // Flags words appearing > 3.5% of total text
  },

  // Monetization & Limits
  pricing: {
    free: {
      atsChecksPerDay: 1,
      resumesAllowed: 1,
      watermarkedPdf: true,
      hasAiTailor: false,
    },
    proMonthly: {
      priceUsd: 19,
      priceInr: 1499,
      interval: "month",
      atsChecksPerDay: 999,
      resumesAllowed: 25,
      watermarkedPdf: false,
      hasAiTailor: true,
      aiCreditsPerMonth: 100,
    },
    jobPack7Day: {
      priceUsd: 9,
      priceInr: 699,
      interval: "7_days",
      atsChecksPerDay: 999,
      resumesAllowed: 5,
      watermarkedPdf: false,
      hasAiTailor: true,
      aiCreditsPerMonth: 30,
    },
  },
} as const;

export type BrandConfig = typeof BRAND_CONFIG;
export default BRAND_CONFIG;
