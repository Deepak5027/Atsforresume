"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ScoreGauge } from "@/components/ui/score-gauge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { JobMatchReport, KeywordMatchItem } from "@/lib/scoring/types";
import {
  GOOD_ATS_RESUME,
  PRODUCT_MANAGER_RESUME,
  DATA_SCIENTIST_RESUME,
  PROBLEMATIC_RESUME,
  SAMPLE_JOB_DESCRIPTION,
  PRODUCT_MANAGER_JD,
  DATA_SCIENTIST_JD,
} from "@/data/sample-resumes";
import {
  Sparkles,
  Briefcase,
  FileText,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  AlertCircle,
  Eye,
  RefreshCw,
  ArrowRight,
  Zap,
  TrendingUp,
  Search,
  Filter,
} from "lucide-react";
import Link from "next/link";

export function JobMatchView() {
  const searchParams = useSearchParams();
  const initialText = searchParams.get("text") || "";

  const [resumeText, setResumeText] = useState(initialText || GOOD_ATS_RESUME);
  const [jdText, setJdText] = useState(SAMPLE_JOB_DESCRIPTION);
  const [targetTitle, setTargetTitle] = useState("Senior Full-Stack Software Engineer");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<JobMatchReport | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [keywordFilter, setKeywordFilter] = useState<"all" | "missing" | "found" | "partial" | "overused">("all");

  const runAnalysis = async () => {
    if (!resumeText.trim() || resumeText.length < 30) {
      setErrorMsg("Please provide your resume text.");
      return;
    }
    if (!jdText.trim() || jdText.length < 30) {
      setErrorMsg("Please paste a target job description.");
      return;
    }

    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await fetch("/api/job-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, jdText, targetTitle }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to analyze job match");

      setReport(data.data);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to analyze match.");
    } finally {
      setLoading(false);
    }
  };

  // Pre-run analysis on mount if default samples present
  useEffect(() => {
    if (resumeText && jdText && !report) {
      runAnalysis();
    }
  }, []);

  const allKeywords: KeywordMatchItem[] = report
    ? [
        ...report.keywords.found,
        ...report.keywords.partial,
        ...report.keywords.missing,
        ...report.keywords.overused,
      ]
    : [];

  const filteredKeywords = allKeywords.filter((k) => {
    if (keywordFilter === "all") return true;
    return k.status === keywordFilter;
  });

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200">
          Job Match Analyzer
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Match Your Resume to Any Role
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Compare your resume against a target job description. Identify keyword gaps, seniority fit, and recruiter first impressions.
        </p>
      </div>

      {/* Preset Demo Switcher */}
      <div className="p-4 rounded-xl bg-card border shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <span className="font-bold text-foreground flex items-center gap-1.5">
          <Sparkles className="h-4 w-4 text-blue-600" />
          Load Full Matched Demo Profiles:
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setResumeText(GOOD_ATS_RESUME);
              setJdText(SAMPLE_JOB_DESCRIPTION);
              setTargetTitle("Senior Full-Stack Software Engineer");
            }}
            className="px-3 py-1.5 rounded-lg border bg-muted/30 hover:border-blue-500 font-semibold text-blue-700 dark:text-blue-300"
          >
            💻 Software Engineer Demo
          </button>
          <button
            onClick={() => {
              setResumeText(PRODUCT_MANAGER_RESUME);
              setJdText(PRODUCT_MANAGER_JD);
              setTargetTitle("Senior Product Manager (B2B SaaS)");
            }}
            className="px-3 py-1.5 rounded-lg border bg-muted/30 hover:border-indigo-500 font-semibold text-indigo-700 dark:text-indigo-300"
          >
            📊 Product Manager Demo
          </button>
          <button
            onClick={() => {
              setResumeText(DATA_SCIENTIST_RESUME);
              setJdText(DATA_SCIENTIST_JD);
              setTargetTitle("Senior Data Scientist / ML Engineer");
            }}
            className="px-3 py-1.5 rounded-lg border bg-muted/30 hover:border-emerald-500 font-semibold text-emerald-700 dark:text-emerald-300"
          >
            🔬 Data Scientist Demo
          </button>
        </div>
      </div>

      {/* Input Panes (Resume + JD) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-card border rounded-2xl p-6 shadow-sm">
        {/* Left: Resume */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
              <FileText className="h-4 w-4 text-blue-600" />
              1. Your Resume Text
            </label>
            <div className="flex gap-2 text-[11px]">
              <button
                onClick={() => setResumeText(GOOD_ATS_RESUME)}
                className="text-blue-600 hover:underline font-medium"
              >
                Sample A
              </button>
              <span>•</span>
              <button
                onClick={() => setResumeText(PROBLEMATIC_RESUME)}
                className="text-rose-600 hover:underline font-medium"
              >
                Sample B
              </button>
            </div>
          </div>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            rows={10}
            placeholder="Paste your resume text here..."
            className="w-full rounded-xl border bg-muted/20 p-3 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Right: Job Description */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
              <Briefcase className="h-4 w-4 text-indigo-600" />
              2. Target Job Description
            </label>
            <input
              type="text"
              value={targetTitle}
              onChange={(e) => setTargetTitle(e.target.value)}
              placeholder="Target Role Title (Optional)"
              className="px-2 py-0.5 text-[11px] rounded border bg-background text-foreground"
            />
          </div>
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            rows={10}
            placeholder="Paste the target job description requirements here..."
            className="w-full rounded-xl border bg-muted/20 p-3 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Action Button */}
        <div className="md:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t">
          <div className="text-xs text-muted-foreground">
            {errorMsg ? (
              <span className="text-rose-600 font-medium">{errorMsg}</span>
            ) : (
              <span>Analyzes hard/soft skill overlap, seniority alignment, and keyword density.</span>
            )}
          </div>
          <Button
            size="lg"
            onClick={runAnalysis}
            disabled={loading}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
          >
            {loading ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Matching Resume Against JD...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Run Match Analysis
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Results View */}
      {report && (
        <div className="space-y-8 animate-in fade-in duration-300">
          {/* Top Score Banner */}
          <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <ScoreGauge
                score={report.overallScore}
                label="Job Match Score"
                probabilityBand={report.probabilityBand}
                size="lg"
              />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h2 className="text-2xl font-bold text-foreground">Qualification Alignment</h2>
                  <Badge variant={report.probabilityBand === "HIGH" ? "success" : report.probabilityBand === "MEDIUM" ? "warning" : "danger"}>
                    {report.probabilityBand} SHORTLIST PROBABILITY
                  </Badge>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                  {report.verdictExplanation}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
                  <span className="text-muted-foreground">
                    Seniority Fit: <strong className="text-foreground">{report.seniorityFit.assessment}</strong>
                  </span>
                  <span className="text-muted-foreground">
                    Missing Required Skills: <strong className="text-rose-600 font-bold">{report.keywords.missing.filter((k) => k.importance === "required").length}</strong>
                  </span>
                  <span className="text-muted-foreground">
                    Over-optimized: <strong>{report.keywords.overused.length}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col gap-2.5 w-full sm:w-auto">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                <Link href={`/tailor?title=${encodeURIComponent(targetTitle)}`}>
                  <Sparkles className="mr-1.5 h-4 w-4" />
                  Tailor Resume to this Role
                </Link>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link href="/check">
                  Run ATS Format Check
                </Link>
              </Button>
            </div>
          </div>

          {/* Dimension Breakdown & Recruiter Glance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left 2 cols: Scoring Dimensions */}
            <div className="md:col-span-2 bg-card border rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-base text-foreground">Scoring Dimension Breakdown</h3>
              <div className="space-y-3.5">
                {/* Hard skills */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-foreground">Hard & Technical Skills</span>
                    <span className="text-muted-foreground">
                      {report.breakdown.hardSkills.score} / {report.breakdown.hardSkills.maxScore} pts ({report.breakdown.hardSkills.found} of {report.breakdown.hardSkills.total} matched)
                    </span>
                  </div>
                  <Progress
                    value={(report.breakdown.hardSkills.score / report.breakdown.hardSkills.maxScore) * 100}
                    indicatorColor="bg-blue-600"
                  />
                </div>

                {/* Experience & Seniority */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-foreground">Experience Level & Seniority</span>
                    <span className="text-muted-foreground">
                      {report.breakdown.experienceLevel.score} / {report.breakdown.experienceLevel.maxScore} pts (JD: {report.breakdown.experienceLevel.required})
                    </span>
                  </div>
                  <Progress
                    value={(report.breakdown.experienceLevel.score / report.breakdown.experienceLevel.maxScore) * 100}
                    indicatorColor="bg-indigo-600"
                  />
                  <div className="text-[11px] text-muted-foreground">{report.seniorityFit.notes}</div>
                </div>

                {/* Job Title Alignment */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-foreground">Job Title & Headline Alignment</span>
                    <span className="text-muted-foreground">
                      {report.breakdown.jobTitleAlignment.score} / {report.breakdown.jobTitleAlignment.maxScore} pts
                    </span>
                  </div>
                  <Progress
                    value={(report.breakdown.jobTitleAlignment.score / report.breakdown.jobTitleAlignment.maxScore) * 100}
                    indicatorColor="bg-emerald-500"
                  />
                </div>

                {/* Soft Skills */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-foreground">Soft Skills & Methodologies</span>
                    <span className="text-muted-foreground">
                      {report.breakdown.softSkills.score} / {report.breakdown.softSkills.maxScore} pts
                    </span>
                  </div>
                  <Progress
                    value={(report.breakdown.softSkills.score / report.breakdown.softSkills.maxScore) * 100}
                    indicatorColor="bg-amber-500"
                  />
                </div>

                {/* Metrics */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-foreground">Quantifiable Impact & Metrics</span>
                    <span className="text-muted-foreground">
                      {report.breakdown.impactMetrics.score} / {report.breakdown.impactMetrics.maxScore} pts
                    </span>
                  </div>
                  <Progress
                    value={(report.breakdown.impactMetrics.score / report.breakdown.impactMetrics.maxScore) * 100}
                    indicatorColor="bg-teal-500"
                  />
                  <div className="text-[11px] text-muted-foreground">{report.breakdown.impactMetrics.details}</div>
                </div>
              </div>
            </div>

            {/* Right col: Recruiter's 6-Second Glance */}
            <div className="space-y-6">
              <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b">
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-blue-600" />
                    <h3 className="font-bold text-sm text-foreground">Recruiter's 6-Second Glance</h3>
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    {report.recruiter6SecGlance.skimmabilityRating}
                  </Badge>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div>
                    <span className="font-bold text-foreground">First Impression:</span>
                    <p className="text-muted-foreground mt-0.5">{report.recruiter6SecGlance.topImpression}</p>
                  </div>

                  <div>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">What Stands Out:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {report.recruiter6SecGlance.strengthsStandout.map((s) => (
                        <Badge key={s} variant="success" className="text-[10px]">
                          ✓ {s}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-bold text-rose-600 dark:text-rose-400">What's Buried or Missing:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {report.recruiter6SecGlance.buriedOrMissing.map((s) => (
                        <Badge key={s} variant="danger" className="text-[10px]">
                          ✗ {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Red Flags Card */}
              {report.redFlags.length > 0 && (
                <div className="bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/60 rounded-2xl p-5 shadow-sm space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-xs text-rose-700 dark:text-rose-400">
                    <AlertTriangle className="h-4 w-4" />
                    Potential Red Flags Detected:
                  </div>
                  <ul className="space-y-1 text-xs text-muted-foreground list-disc pl-4">
                    {report.redFlags.map((flag, idx) => (
                      <li key={idx}>{flag}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Keyword Gap Table */}
          <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b">
              <div>
                <h3 className="font-bold text-lg text-foreground">Comprehensive Keyword Gap Analysis</h3>
                <p className="text-xs text-muted-foreground">
                  Exact and semantic skill matches identified from the job description.
                </p>
              </div>

              {/* Status filter tabs */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(["all", "missing", "found", "partial", "overused"] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setKeywordFilter(filter)}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg capitalize transition-colors ${
                      keywordFilter === filter
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {filter} (
                    {filter === "all"
                      ? allKeywords.length
                      : allKeywords.filter((k) => k.status === filter).length}
                    )
                  </button>
                ))}
              </div>
            </div>

            {filteredKeywords.length === 0 ? (
              <div className="py-8 text-center text-xs text-muted-foreground">
                No keywords found under this filter.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-muted/40 text-muted-foreground uppercase text-[10px] font-semibold border-b">
                    <tr>
                      <th className="p-3">Skill / Keyword</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Importance</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actionable Recommendation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredKeywords.map((item, idx) => {
                      const isFound = item.status === "found";
                      const isPartial = item.status === "partial";
                      const isOverused = item.status === "overused";
                      const isMissing = item.status === "missing";

                      return (
                        <tr key={idx} className="hover:bg-muted/20 transition-colors">
                          <td className="p-3 font-bold text-foreground capitalize">
                            {item.keyword}
                            {item.synonymMatched && (
                              <span className="block text-[10px] font-normal text-muted-foreground">
                                Matched as "{item.synonymMatched}"
                              </span>
                            )}
                          </td>
                          <td className="p-3 text-muted-foreground uppercase text-[10px]">
                            {item.category}
                          </td>
                          <td className="p-3">
                            <Badge
                              variant={item.importance === "required" ? "destructive" : "outline"}
                              className="text-[10px] capitalize"
                            >
                              {item.importance}
                            </Badge>
                          </td>
                          <td className="p-3">
                            {isFound && <Badge variant="success" className="text-[10px]">✓ Found</Badge>}
                            {isPartial && <Badge variant="warning" className="text-[10px]">~ Partial</Badge>}
                            {isMissing && <Badge variant="danger" className="text-[10px]">✗ Missing</Badge>}
                            {isOverused && <Badge variant="destructive" className="text-[10px]">⚠ Overused</Badge>}
                          </td>
                          <td className="p-3 text-muted-foreground text-[11px] leading-relaxed max-w-md">
                            {item.recommendation}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
