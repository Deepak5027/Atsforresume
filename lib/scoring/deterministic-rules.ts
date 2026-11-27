import { ATSCompatibilityReport, ScoringIssue } from "./types";
import { BRAND_CONFIG } from "@/config/brand";

const COMMON_HEADINGS = {
  experience: [
    /^(work\s+)?experience/i,
    /^employment\s+(history|record)/i,
    /^professional\s+experience/i,
    /^career\s+history/i,
    /^work\s+history/i,
  ],
  education: [
    /^education(al\s+background)?/i,
    /^academic\s+(background|qualifications|history)/i,
    /^degrees/i,
  ],
  skills: [
    /^skills(\s+(&|and)\s+abilities)?/i,
    /^technical\s+skills/i,
    /^core\s+competencies/i,
    /^key\s+skills/i,
    /^areas\s+of\s+expertise/i,
  ],
  projects: [
    /^(technical\s+|key\s+)?projects/i,
    /^selected\s+projects/i,
    /^academic\s+projects/i,
  ],
  summary: [
    /^professional\s+summary/i,
    /^(career\s+)?summary/i,
    /^profile/i,
    /^about\s+me/i,
    /^executive\s+summary/i,
  ],
  certifications: [
    /^certifications?(\s+(&|and)\s+licenses)?/i,
    /^licenses/i,
    /^credentials/i,
  ],
};

const ACTION_VERBS = new Set([
  "accelerated", "achieved", "analyzed", "architected", "automated", "built", "spearheaded",
  "championed", "collaborated", "constructed", "created", "decreased", "delivered", "deployed",
  "designed", "developed", "devised", "directed", "doubled", "drove", "eliminated", "engineered",
  "established", "executed", "expanded", "expedited", "formulated", "founded", "generated",
  "guided", "implemented", "improved", "increased", "initiated", "innovated", "instituted",
  "integrated", "introduced", "launched", "led", "managed", "maximized", "mentored", "migrated",
  "minimized", "modernized", "negotiated", "optimized", "orchestrated", "overhauled", "partnered",
  "pioneered", "planned", "produced", "programmed", "reduced", "reengineered", "resolved",
  "revamped", "scaled", "simplified", "solved", "streamlined", "strengthened", "structured",
  "surpassed", "trained", "transformed", "unified", "upgraded", "yielded"
]);

export function runDeterministicAtsAudit(rawText: string, metadata?: { fileName?: string; fileType?: string }): ATSCompatibilityReport {
  const issues: ScoringIssue[] = [];
  const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const wordCount = rawText.split(/\s+/).filter(Boolean).length;

  // 1. Parseability & File Check (Max 20)
  let parseScore = 20;
  if (!rawText || rawText.trim().length < 100) {
    parseScore = 2;
    issues.push({
      id: "unparseable-doc",
      category: "parseability",
      severity: "critical",
      title: "Extracted Text Too Short / Unparseable",
      message: "The document contains almost no readable text layer. If this is a scanned PDF or flattened image, enterprise ATS systems (like Workday or Taleo) will mark your application completely blank.",
      deduction: 18,
      fixSuggestion: "Export your resume directly from Word or an ATS-safe builder as a digital PDF with select-and-copy text.",
    });
  } else if (rawText.length > 50000) {
    parseScore -= 5;
    issues.push({
      id: "excessive-length",
      category: "parseability",
      severity: "warning",
      title: "Excessive Text Length",
      message: `Your resume contains ${wordCount} words. Standard resumes should be between 400 and 1,000 words.`,
      deduction: 5,
      fixSuggestion: "Condense your resume to 1-2 pages maximum by trimming early career details or verbose phrasing.",
    });
  }

  // Check for suspicious control characters or font encoding errors
  const nullChars = (rawText.match(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g) || []).length;
  if (nullChars > 5) {
    parseScore -= 5;
    issues.push({
      id: "encoding-glitches",
      category: "parseability",
      severity: "warning",
      title: "Character Encoding Artifacts Detected",
      message: "Detected corrupted font glyphs or non-standard characters that can break parsing algorithms.",
      deduction: 5,
      fixSuggestion: "Stick to standard fonts such as Arial, Calibri, Helvetica, or Times New Roman without custom icon fonts.",
    });
  }

  // 2. Layout & Formatting Safety (Max 25)
  let layoutScore = 25;
  // Detect table markers or column interleaving indicators
  const tableMarkers = (rawText.match(/[|│┼┌┐└┘├┤─]/g) || []).length;
  if (tableMarkers > 10) {
    layoutScore -= 10;
    issues.push({
      id: "table-layout-detected",
      category: "layout",
      severity: "warning",
      title: "Complex Table Formatting Detected",
      message: "Detected table borders or ASCII table delimiters. ATS parsers read left-to-right across columns, often mixing up different cells.",
      deduction: 10,
      fixSuggestion: "Convert table content into clean single-column bulleted lists.",
    });
  }

  // Detect email in header/footer (common failure)
  const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/;
  const emailMatch = rawText.match(emailRegex);
  const detectedEmail = emailMatch ? emailMatch[1] : undefined;

  // Phone regex (international & US formats)
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
  const phoneMatch = rawText.match(phoneRegex);
  const detectedPhone = phoneMatch ? phoneMatch[0] : undefined;

  // LinkedIn regex
  const linkedinRegex = /(?:linkedin\.com\/in\/[\w-]+|linkedin:?\s*[\w-]+)/i;
  const linkedinMatch = rawText.match(linkedinRegex);
  const detectedLinkedin = linkedinMatch ? linkedinMatch[0] : undefined;

  // Location detection
  const locationRegex = /([A-Z][a-zA-Z\s]+,\s*(?:[A-Z]{2}|[A-Z][a-zA-Z]+))/;
  const locationMatch = rawText.match(locationRegex);
  const detectedLocation = locationMatch ? locationMatch[0] : undefined;

  // 3. Contact Information (Max 15)
  let contactScore = 15;
  if (!detectedEmail) {
    contactScore -= 10;
    issues.push({
      id: "missing-email",
      category: "contact",
      severity: "critical",
      title: "Contact Email Not Detected",
      message: "No valid email address was found in the readable body text. If your email is inside a header canvas or an unlinked image icon, parsers will discard it.",
      deduction: 10,
      fixSuggestion: "Place your plain email address directly at the top of the body text (e.g. name@email.com).",
    });
  }
  if (!detectedPhone) {
    contactScore -= 3;
    issues.push({
      id: "missing-phone",
      category: "contact",
      severity: "warning",
      title: "Phone Number Not Detected",
      message: "Could not find a standard phone format. Recruiters and automated outreach tools require a telephone number.",
      deduction: 3,
      fixSuggestion: "Add your phone number with country/area code in standard format (e.g., +1 (555) 123-4567).",
    });
  }
  if (!detectedLinkedin) {
    contactScore -= 2;
    issues.push({
      id: "missing-linkedin",
      category: "contact",
      severity: "tip",
      title: "LinkedIn Profile URL Recommended",
      message: "Over 87% of recruiters cross-reference LinkedIn profiles during initial screening.",
      deduction: 2,
      fixSuggestion: "Include your customized LinkedIn handle: linkedin.com/in/yourname.",
    });
  }

  // 4. Section Heading Recognition (Max 15)
  let sectionScore = 15;
  const detectedHeadings: string[] = [];
  const missingCrucialHeadings: string[] = [];

  for (const [key, patterns] of Object.entries(COMMON_HEADINGS)) {
    const found = lines.some((line) => patterns.some((p) => p.test(line)));
    if (found) {
      detectedHeadings.push(key);
    } else {
      if (key === "experience" || key === "education" || key === "skills") {
        missingCrucialHeadings.push(key);
      }
    }
  }

  if (missingCrucialHeadings.includes("experience")) {
    sectionScore -= 8;
    issues.push({
      id: "missing-exp-header",
      category: "sections",
      severity: "critical",
      title: "Work Experience Section Heading Not Recognized",
      message: "Could not find standard headings like 'Work Experience' or 'Employment History'. Unconventional headings like 'Where I've Been' confuse parsers.",
      deduction: 8,
      fixSuggestion: "Use the universal header 'Work Experience' or 'Professional Experience'.",
    });
  }
  if (missingCrucialHeadings.includes("education")) {
    sectionScore -= 4;
    issues.push({
      id: "missing-edu-header",
      category: "sections",
      severity: "warning",
      title: "Education Section Heading Not Found",
      message: "No standard 'Education' section heading detected. Educational degrees might not be cataloged.",
      deduction: 4,
      fixSuggestion: "Add a clear heading titled 'Education'.",
    });
  }
  if (missingCrucialHeadings.includes("skills")) {
    sectionScore -= 3;
    issues.push({
      id: "missing-skills-header",
      category: "sections",
      severity: "warning",
      title: "Skills Section Heading Not Found",
      message: "Dedicated 'Skills' section heading was not recognized. Grouping your skills under a clear heading boosts automatic indexing.",
      deduction: 3,
      fixSuggestion: "Create a dedicated 'Skills' or 'Technical Skills' section.",
    });
  }

  // 5. Date Consistency & Chronology (Max 10)
  let dateScore = 10;
  // Match standard dates like Jan 2020, 01/2020, 2018 - 2022, 2020 - Present
  const datePattern = /(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[\s,.-]+(?:\d{4}|\d{2})|\d{1,2}\/\d{4}|\d{4})\s*(?:-|–|—|to)\s*(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[\s,.-]+(?:\d{4}|\d{2})|\d{1,2}\/\d{4}|\d{4}|present|current)/gi;
  const dateMatches = rawText.match(datePattern) || [];

  if (dateMatches.length === 0) {
    dateScore -= 6;
    issues.push({
      id: "unrecognized-dates",
      category: "dates",
      severity: "warning",
      title: "Non-standard or Missing Date Formats",
      message: "Could not identify standard employment date ranges (e.g., '03/2021 - Present' or 'Jan 2021 - Dec 2023').",
      deduction: 6,
      fixSuggestion: "Format all role dates consistently using 'Month YYYY – Month YYYY' or 'MM/YYYY – Present'.",
    });
  }

  // 6. Bullet Point Quality & Metrics (Max 15)
  let bulletScore = 15;
  const bulletLines = lines.filter((l) => /^[•\-\*\u2022\u2023\u25E6]\s+/.test(l) || /^\d+\.\s+/.test(l));
  const totalBullets = bulletLines.length;

  let bulletsWithMetrics = 0;
  let bulletsStartingWithActionVerb = 0;

  const metricRegex = /(\d+[%kKmMbB]?|\$\d+|\d+\+?|\d+\s*(?:percent|users|clients|projects|million|thousand))/i;

  for (const bullet of bulletLines) {
    const cleanBullet = bullet.replace(/^[•\-\*\u2022\u2023\u25E6\d\.]+\s*/, "").trim();
    if (metricRegex.test(cleanBullet)) {
      bulletsWithMetrics++;
    }
    const firstWord = cleanBullet.split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, "");
    if (firstWord && ACTION_VERBS.has(firstWord)) {
      bulletsStartingWithActionVerb++;
    }
  }

  const metricRatio = totalBullets > 0 ? bulletsWithMetrics / totalBullets : 0;
  if (totalBullets === 0) {
    bulletScore -= 8;
    issues.push({
      id: "no-bullet-points",
      category: "bullets",
      severity: "warning",
      title: "Few or No Standard Bullet Points",
      message: "Resumes written in narrative paragraphs are difficult for both human recruiters and parsing bots to digest.",
      deduction: 8,
      fixSuggestion: "Break job descriptions into 3-5 concise bullet points beginning with action verbs.",
    });
  } else if (metricRatio < 0.3) {
    bulletScore -= 5;
    issues.push({
      id: "low-metrics",
      category: "bullets",
      severity: "warning",
      title: "Low Quantifiable Impact (Metrics Missing)",
      message: `Only ${Math.round(metricRatio * 100)}% of your bullet points contain numbers, percentages, or dollar amounts. Recruiters look for measurable proof of performance.`,
      deduction: 5,
      fixSuggestion: "Apply the Google X-Y-Z formula: 'Accomplished [X] as measured by [Y], by doing [Z]'. Add concrete numbers.",
    });
  }

  // Calculate total score
  const overallScore = Math.max(
    10,
    Math.min(100, Math.round(parseScore + layoutScore + contactScore + sectionScore + dateScore + bulletScore))
  );

  const probabilityBand =
    overallScore >= BRAND_CONFIG.scoring.probabilityThresholds.high
      ? "HIGH"
      : overallScore >= BRAND_CONFIG.scoring.probabilityThresholds.medium
      ? "MEDIUM"
      : "LOW";

  const estimatedPages = wordCount < 450 ? 1 : wordCount < 950 ? 2 : Math.ceil(wordCount / 500);

  return {
    overallScore,
    probabilityBand,
    categories: {
      parseability: { score: Math.max(0, parseScore), maxScore: 20, details: `${wordCount} words extracted.` },
      layoutSafety: { score: Math.max(0, layoutScore), maxScore: 25, details: tableMarkers > 0 ? "Table artifacts detected" : "Safe single-column structure" },
      sectionHeadings: { score: Math.max(0, sectionScore), maxScore: 15, details: `${detectedHeadings.length} standard sections detected` },
      contactInfo: { score: Math.max(0, contactScore), maxScore: 15, details: detectedEmail ? `Found ${detectedEmail}` : "Email missing" },
      dateConsistency: { score: Math.max(0, dateScore), maxScore: 10, details: `${dateMatches.length} formatted date ranges found` },
      bulletQuality: { score: Math.max(0, bulletScore), maxScore: 15, details: `${Math.round(metricRatio * 100)}% bullets with quantifiable metrics` },
    },
    detectedHeadings,
    missingCrucialHeadings,
    contactDetected: {
      email: detectedEmail,
      phone: detectedPhone,
      location: detectedLocation,
      linkedin: detectedLinkedin,
    },
    rawTextPreview: rawText.slice(0, 4000), // Raw plain-text preview
    issues,
    metricsDensity: {
      totalBullets,
      bulletsWithMetrics,
      percentageWithMetrics: Math.round(metricRatio * 100),
    },
    pageEstimate: estimatedPages,
    estimatedExperienceYears: Math.min(15, Math.max(1, dateMatches.length * 2)),
  };
}
