import { KeywordMatchItem, JobMatchReport } from "./types";
import { BRAND_CONFIG } from "@/config/brand";

// Common tech, business, and domain skills with synonyms and aliases
export const SKILL_TAXONOMY: Record<string, { category: "hard" | "soft" | "tool" | "certification" | "industry"; synonyms: string[] }> = {
  // Frontend
  react: { category: "hard", synonyms: ["reactjs", "react.js"] },
  typescript: { category: "hard", synonyms: ["ts"] },
  javascript: { category: "hard", synonyms: ["js", "es6", "ecmascript"] },
  nextjs: { category: "hard", synonyms: ["next.js", "next"] },
  vue: { category: "hard", synonyms: ["vuejs", "vue.js"] },
  angular: { category: "hard", synonyms: ["angularjs", "angular 2+"] },
  html: { category: "hard", synonyms: ["html5"] },
  css: { category: "hard", synonyms: ["css3", "sass", "scss", "tailwind", "tailwindcss"] },
  tailwind: { category: "hard", synonyms: ["tailwindcss"] },
  redux: { category: "hard", synonyms: ["redux toolkit", "rtk"] },
  
  // Backend & Databases
  nodejs: { category: "hard", synonyms: ["node.js", "node"] },
  python: { category: "hard", synonyms: ["py"] },
  java: { category: "hard", synonyms: ["core java", "j2ee"] },
  golang: { category: "hard", synonyms: ["go", "go language"] },
  rust: { category: "hard", synonyms: ["rustlang"] },
  csharp: { category: "hard", synonyms: ["c#", ".net", "dotnet"] },
  postgresql: { category: "hard", synonyms: ["postgres", "pgsql"] },
  mysql: { category: "hard", synonyms: ["my-sql"] },
  mongodb: { category: "hard", synonyms: ["mongo"] },
  redis: { category: "hard", synonyms: ["redis cache"] },
  graphql: { category: "hard", synonyms: ["gql"] },
  restapi: { category: "hard", synonyms: ["rest", "restful", "rest api", "apis"] },

  // Cloud & DevOps
  aws: { category: "hard", synonyms: ["amazon web services", "ec2", "s3", "lambda"] },
  docker: { category: "hard", synonyms: ["containerization", "containers"] },
  kubernetes: { category: "hard", synonyms: ["k8s"] },
  gcp: { category: "hard", synonyms: ["google cloud", "google cloud platform"] },
  azure: { category: "hard", synonyms: ["microsoft azure"] },
  terraform: { category: "hard", synonyms: ["iac", "infrastructure as code"] },
  cicd: { category: "hard", synonyms: ["ci/cd", "continuous integration", "github actions", "gitlab ci", "jenkins"] },
  linux: { category: "hard", synonyms: ["unix", "bash", "shell scripting"] },

  // Data & AI
  sql: { category: "hard", synonyms: ["structured query language"] },
  machinelearning: { category: "hard", synonyms: ["ml", "machine learning"] },
  deeplearning: { category: "hard", synonyms: ["deep learning", "neural networks"] },
  tensorflow: { category: "hard", synonyms: ["tf"] },
  pytorch: { category: "hard", synonyms: ["torch"] },
  pandas: { category: "hard", synonyms: ["numpy", "scipy"] },
  llm: { category: "hard", synonyms: ["large language models", "generative ai", "genai", "prompt engineering"] },

  // Soft Skills & Methodologies
  agile: { category: "soft", synonyms: ["scrum", "sprints", "kanban"] },
  leadership: { category: "soft", synonyms: ["team leadership", "mentorship", "people management"] },
  communication: { category: "soft", synonyms: ["written communication", "verbal communication", "presentation skills"] },
  collaboration: { category: "soft", synonyms: ["cross-functional collaboration", "teamwork"] },
  problemsolving: { category: "soft", synonyms: ["analytical skills", "troubleshooting", "critical thinking"] },
  stakeholdermanagement: { category: "soft", synonyms: ["stakeholder communication", "client management"] },

  // Product & Business
  productmanagement: { category: "hard", synonyms: ["product strategy", "roadmap", "user stories"] },
  seo: { category: "hard", synonyms: ["search engine optimization", "organic search"] },
  analytics: { category: "hard", synonyms: ["google analytics", "amplitude", "mixpanel", "posthog"] },
};

function normalizeToken(token: string): string {
  return token.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function extractSkillsFromText(text: string): { required: string[]; preferred: string[] } {
  const lower = text.toLowerCase();
  const required: string[] = [];
  const preferred: string[] = [];

  // Split into sections if JD has explicit headers
  const requiredSectionRegex = /(?:requirements|qualifications|what you'?ll need|what we'?re looking for|must have|minimum qualifications)[\s\S]*?(?:nice to have|preferred qualifications|bonus points|benefits|about us|$)/i;
  const preferredSectionRegex = /(?:nice to have|preferred qualifications|bonus points|desirable|plus)[\s\S]*/i;

  const reqMatch = text.match(requiredSectionRegex);
  const reqText = reqMatch ? reqMatch[0].toLowerCase() : lower;
  const prefMatch = text.match(preferredSectionRegex);
  const prefText = prefMatch ? prefMatch[0].toLowerCase() : "";

  for (const [skillKey, { synonyms }] of Object.entries(SKILL_TAXONOMY)) {
    const allVariants = [skillKey, ...synonyms];
    const inReq = allVariants.some((variant) => reqText.includes(variant.toLowerCase()));
    const inPref = prefText ? allVariants.some((variant) => prefText.includes(variant.toLowerCase())) : false;

    if (inReq) {
      required.push(skillKey);
    } else if (inPref) {
      preferred.push(skillKey);
    }
  }

  // Fallback: if JD didn't have clear sections, extract all matching skills as required/preferred
  if (required.length === 0 && preferred.length === 0) {
    for (const [skillKey, { synonyms }] of Object.entries(SKILL_TAXONOMY)) {
      if ([skillKey, ...synonyms].some((v) => lower.includes(v.toLowerCase()))) {
        required.push(skillKey);
      }
    }
  }

  return { required, preferred };
}

export function analyzeJobMatch(
  resumeText: string,
  jdText: string,
  targetTitle?: string
): JobMatchReport {
  const resumeLower = resumeText.toLowerCase();
  const jdLower = jdText.toLowerCase();
  const resumeWords = resumeText.split(/\s+/).filter(Boolean);
  const totalResumeWords = Math.max(1, resumeWords.length);

  // 1. Extract skills from JD
  const { required: jdRequired, preferred: jdPreferred } = extractSkillsFromText(jdText);
  const allJdSkills = Array.from(new Set([...jdRequired, ...jdPreferred]));

  const foundItems: KeywordMatchItem[] = [];
  const partialItems: KeywordMatchItem[] = [];
  const missingItems: KeywordMatchItem[] = [];
  const overusedItems: KeywordMatchItem[] = [];

  // Check word frequencies for anti-stuffing
  const wordFrequencyMap: Record<string, number> = {};
  for (const word of resumeWords) {
    const clean = normalizeToken(word);
    if (clean.length > 2) {
      wordFrequencyMap[clean] = (wordFrequencyMap[clean] || 0) + 1;
    }
  }

  let hardSkillsMatched = 0;
  let hardSkillsTotal = 0;
  let softSkillsMatched = 0;
  let softSkillsTotal = 0;

  for (const skillKey of allJdSkills) {
    const meta = SKILL_TAXONOMY[skillKey] || { category: "hard", synonyms: [] };
    const isRequired = jdRequired.includes(skillKey);
    const variants = [skillKey, ...meta.synonyms];

    if (meta.category === "soft") {
      softSkillsTotal++;
    } else {
      hardSkillsTotal++;
    }

    // Check exact match
    let matchedVariant: string | undefined;
    let frequency = 0;

    for (const variant of variants) {
      const regex = new RegExp(`\\b${variant.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&")}\\b`, "i");
      if (regex.test(resumeText)) {
        matchedVariant = variant;
        const norm = normalizeToken(variant);
        frequency += wordFrequencyMap[norm] || 1;
      }
    }

    // Check anti-stuffing threshold
    const percentOccur = (frequency / totalResumeWords) * 100;
    const isOverused = frequency > 7 || percentOccur > BRAND_CONFIG.scoring.stuffingWarningThresholdPercent;

    if (isOverused) {
      overusedItems.push({
        keyword: skillKey,
        category: meta.category,
        importance: isRequired ? "required" : "preferred",
        status: "overused",
        frequencyInResume: frequency,
        recommendation: `Keyword appears ${frequency} times (${percentOccur.toFixed(1)}% of resume). Reduce repetition to prevent penalty for keyword stuffing.`,
      });
    }

    if (matchedVariant) {
      if (meta.category === "soft") softSkillsMatched++;
      else hardSkillsMatched++;

      foundItems.push({
        keyword: skillKey,
        category: meta.category,
        importance: isRequired ? "required" : "preferred",
        status: "found",
        frequencyInResume: frequency,
        synonymMatched: matchedVariant !== skillKey ? matchedVariant : undefined,
        recommendation: `Well integrated in your resume${matchedVariant !== skillKey ? ` as "${matchedVariant}"` : ""}.`,
      });
    } else {
      // Check partial / semantic match
      const partialHit = variants.some((v) => resumeLower.includes(v.slice(0, Math.min(v.length, 4))));
      if (partialHit) {
        if (meta.category === "soft") softSkillsMatched += 0.5;
        else hardSkillsMatched += 0.5;

        partialItems.push({
          keyword: skillKey,
          category: meta.category,
          importance: isRequired ? "required" : "preferred",
          status: "partial",
          frequencyInResume: 0,
          recommendation: `Mentioned vaguely. Clearly state "${skillKey}" with specific accomplishments.`,
        });
      } else {
        missingItems.push({
          keyword: skillKey,
          category: meta.category,
          importance: isRequired ? "required" : "preferred",
          status: "missing",
          frequencyInResume: 0,
          recommendation: isRequired
            ? `Required in JD. If you possess experience with ${skillKey}, add it directly under your experience bullets.`
            : `Nice-to-have skill. Add if relevant to strengthen competitive edge.`,
        });
      }
    }
  }

  // 2. Score Calculation by Dimension
  const hardScore = hardSkillsTotal > 0 ? (hardSkillsMatched / hardSkillsTotal) * 35 : 28;
  const softScore = softSkillsTotal > 0 ? (softSkillsMatched / softSkillsTotal) * 10 : 8;

  // Title alignment
  let titleScore = 15;
  const titleToCheck = targetTitle?.toLowerCase() || "";
  if (titleToCheck && !resumeLower.includes(titleToCheck)) {
    titleScore = 7;
  }

  // Experience level estimation
  let expScore = 20;
  const reqSeniorWords = ["senior", "lead", "principal", "staff", "director", "head", "vp"];
  const isSeniorJd = reqSeniorWords.some((w) => jdLower.includes(w));
  const hasSeniorResume = reqSeniorWords.some((w) => resumeLower.includes(w));

  let seniorityFitAssessment: "Aligned" | "Overqualified" | "Underqualified" | "Slightly Below Target" = "Aligned";
  if (isSeniorJd && !hasSeniorResume) {
    expScore = 12;
    seniorityFitAssessment = "Slightly Below Target";
  }

  // Metrics presence
  const metricRegex = /(\d+[%kKmMbB]?|\$\d+|\d+\+?|\d+\s*(?:percent|users|clients|revenue|saved))/i;
  const hasMetrics = metricRegex.test(resumeText);
  const metricScore = hasMetrics ? 10 : 4;

  // Education presence
  const hasDegree = /(?:bachelor|master|b\.s|m\.s|phd|degree|btech|mtech)/i.test(resumeLower);
  const educationScore = hasDegree ? 10 : 6;

  // Total Job Match Score (0 - 100)
  let rawScore = Math.round(hardScore + softScore + titleScore + expScore + metricScore + educationScore);
  // Cap deduction for severe keyword stuffing
  if (overusedItems.length >= 3) {
    rawScore = Math.max(10, rawScore - 10);
  }
  const overallScore = Math.max(10, Math.min(100, rawScore));

  const probabilityBand =
    overallScore >= BRAND_CONFIG.scoring.probabilityThresholds.high
      ? "HIGH"
      : overallScore >= BRAND_CONFIG.scoring.probabilityThresholds.medium
      ? "MEDIUM"
      : "LOW";

  // Red flags detection
  const redFlags: string[] = [];
  if (overusedItems.length > 0) {
    redFlags.push(`${overusedItems.length} keywords appear unnaturally stuffed.`);
  }
  if (!hasMetrics) {
    redFlags.push("Absence of measurable results or metrics in experience bullets.");
  }
  if (missingItems.filter((i) => i.importance === "required").length > 4) {
    redFlags.push("Missing 5+ required technical core qualifications.");
  }

  // Action plan
  const actionPlan: string[] = [];
  const topMissingRequired = missingItems.filter((i) => i.importance === "required").slice(0, 3);
  if (topMissingRequired.length > 0) {
    actionPlan.push(`Incorporate these priority missing skills if experienced: ${topMissingRequired.map((k) => k.keyword).join(", ")}.`);
  }
  if (!hasMetrics) {
    actionPlan.push("Add quantifiable metrics (%, $, scale, users) to your most recent position.");
  }
  if (titleToCheck && !resumeLower.includes(titleToCheck)) {
    actionPlan.push(`Ensure your target title (${targetTitle}) is reflected in your resume summary headline.`);
  }

  return {
    overallScore,
    probabilityBand,
    verdictExplanation:
      probabilityBand === "HIGH"
        ? "Your profile aligns strongly with the core requirements of this role. You demonstrate strong skill overlap and appropriate seniority."
        : probabilityBand === "MEDIUM"
        ? "You meet the foundational criteria, but closing gaps in high-priority required skills will significantly enhance shortlist chances."
        : "Significant qualification gaps detected. Ensure missing essential competencies are addressed before applying.",
    breakdown: {
      hardSkills: {
        score: Math.round(hardScore),
        maxScore: 35,
        found: Math.round(hardSkillsMatched),
        total: hardSkillsTotal,
      },
      experienceLevel: {
        score: Math.round(expScore),
        maxScore: 20,
        required: isSeniorJd ? "Senior (5+ yrs)" : "Mid-Level (2-4 yrs)",
        candidate: hasSeniorResume ? "Senior" : "Mid/Early",
      },
      jobTitleAlignment: {
        score: titleScore,
        maxScore: 15,
        candidateTitles: [],
        targetTitle: targetTitle || "Position Title",
      },
      softSkills: {
        score: Math.round(softScore),
        maxScore: 10,
        found: Math.round(softSkillsMatched),
        total: softSkillsTotal,
      },
      educationCertifications: {
        score: educationScore,
        maxScore: 10,
        details: hasDegree ? "Degree credentials recognized" : "Degree not explicitly stated",
      },
      impactMetrics: {
        score: metricScore,
        maxScore: 10,
        details: hasMetrics ? "Measurable impact found" : "Lacks quantifiable metrics",
      },
    },
    keywords: {
      found: foundItems,
      partial: partialItems,
      missing: missingItems,
      overused: overusedItems,
    },
    seniorityFit: {
      targetLevel: isSeniorJd ? "Senior" : "Mid-Level",
      candidateLevel: hasSeniorResume ? "Senior" : "Mid-Level",
      assessment: seniorityFitAssessment,
      notes: isSeniorJd && !hasSeniorResume
        ? "The role emphasizes Senior-level scope. Ensure your leadership and project scale are highlighted."
        : "Seniority appears well aligned.",
    },
    recruiter6SecGlance: {
      topImpression: hasSeniorResume
        ? "Experienced candidate with solid domain background."
        : "Competent practitioner with potential for growth.",
      strengthsStandout: foundItems.slice(0, 3).map((k) => k.keyword),
      buriedOrMissing: missingItems.slice(0, 3).map((k) => k.keyword),
      skimmabilityRating: hasMetrics ? "Good" : "Fair",
    },
    redFlags,
    actionPlan,
  };
}
