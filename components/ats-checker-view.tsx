"use client";

import React, { useState } from "react";
import { ScoreGauge } from "@/components/ui/score-gauge";
import { AtsPreviewModal } from "@/components/ats-preview-modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ATSCompatibilityReport, ScoringIssue } from "@/lib/scoring/types";
import { GOOD_ATS_RESUME, PROBLEMATIC_RESUME } from "@/data/sample-resumes";
import {
  UploadCloud,
  FileText,
  Eye,
  AlertCircle,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  Linkedin,
} from "lucide-react";
import Link from "next/link";

export function AtsCheckerView() {
  const [file, setFile] = useState<File | null>(null);
  const [pastedText, setPastedText] = useState("");
  const [inputMode, setInputMode] = useState<"upload" | "paste">("upload");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<ATSCompatibilityReport | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [issueFilter, setIssueFilter] = useState<"all" | "critical" | "warning" | "tip">("all");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileUpload = async (selectedFile: File) => {
    setFile(selectedFile);
    setErrorMsg(null);
    setLoading(true);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const res = await fetch("/api/ats-check", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to analyze resume");

      setReport(data.data.atsAudit);
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handlePastedScan = async () => {
    if (!pastedText.trim() || pastedText.length < 30) {
      setErrorMsg("Please paste at least 30 characters of resume text.");
      return;
    }
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await fetch("/api/ats-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rawText: pastedText }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to analyze resume");

      setReport(data.data.atsAudit);
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const loadSample = (sample: string) => {
    setPastedText(sample);
    setInputMode("paste");
    setErrorMsg(null);
  };

  const filteredIssues = report?.issues.filter((issue) => {
    if (issueFilter === "all") return true;
    return issue.severity === issueFilter;
  });

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      {/* Upload & Input Header */}
      {!report && (
        <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-semibold mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Enterprise ATS Parser Simulator • 100% Free & Private</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Test Your Resume’s ATS Compatibility
          </h1>
          <p className="mt-2 text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto">
            Discover how Workday, Taleo, Greenhouse, and Lever parse your resume. Identify layout traps, missing headings, and formatting bugs before you apply.
          </p>

          {/* Input Method Toggle */}
          <div className="mt-6 flex justify-center gap-2">
            <Button
              variant={inputMode === "upload" ? "default" : "outline"}
              size="sm"
              onClick={() => setInputMode("upload")}
            >
              <UploadCloud className="mr-1.5 h-4 w-4" />
              Upload PDF / DOCX
            </Button>
            <Button
              variant={inputMode === "paste" ? "default" : "outline"}
              size="sm"
              onClick={() => setInputMode("paste")}
            >
              <FileText className="mr-1.5 h-4 w-4" />
              Paste Plain Text
            </Button>
          </div>

          {/* Quick Demo Preloads */}
          <div className="mt-5 p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-900/40 text-xs text-foreground space-y-2">
            <span className="font-bold flex items-center justify-center gap-1.5 text-blue-700 dark:text-blue-300">
              <Sparkles className="h-4 w-4" /> Try Real Interactive Demos (1-Click Test):
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => loadSample(GOOD_ATS_RESUME)}
                className="px-3 py-1.5 rounded-lg bg-card border shadow-xs hover:border-blue-500 font-semibold text-blue-700 dark:text-blue-300 transition-colors"
              >
                💻 Full-Stack Dev (Score: 100)
              </button>
              <button
                onClick={() => {
                  import("@/data/sample-resumes").then((m) => loadSample(m.PRODUCT_MANAGER_RESUME));
                }}
                className="px-3 py-1.5 rounded-lg bg-card border shadow-xs hover:border-blue-500 font-semibold text-indigo-700 dark:text-indigo-300 transition-colors"
              >
                📊 Product Manager (Score: 92)
              </button>
              <button
                onClick={() => {
                  import("@/data/sample-resumes").then((m) => loadSample(m.DATA_SCIENTIST_RESUME));
                }}
                className="px-3 py-1.5 rounded-lg bg-card border shadow-xs hover:border-blue-500 font-semibold text-emerald-700 dark:text-emerald-300 transition-colors"
              >
                🔬 Data Scientist (Score: 90)
              </button>
              <button
                onClick={() => loadSample(PROBLEMATIC_RESUME)}
                className="px-3 py-1.5 rounded-lg bg-card border shadow-xs hover:border-rose-500 font-semibold text-rose-700 dark:text-rose-400 transition-colors"
              >
                ⚠️ At-Risk Resume (Score: 62)
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="mt-4 p-3 rounded-lg bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300 text-xs text-center border border-rose-200">
              {errorMsg}
            </div>
          )}

          {/* File Upload Dropzone */}
          {inputMode === "upload" && (
            <div className="mt-6">
              <label className="relative flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/30 hover:border-blue-500 rounded-xl p-10 cursor-pointer bg-muted/10 transition-colors">
                <input
                  type="file"
                  accept=".pdf,.docx,.doc,.txt"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFileUpload(f);
                  }}
                  disabled={loading}
                />
                <div className="p-4 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 mb-3">
                  {loading ? (
                    <RefreshCw className="h-8 w-8 animate-spin" />
                  ) : (
                    <UploadCloud className="h-8 w-8" />
                  )}
                </div>
                <div className="font-semibold text-base text-foreground">
                  {loading ? "Parsing resume with ATS engine..." : "Drop your resume file here or click to browse"}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Supports PDF, DOCX, and TXT (Max 5MB). Encrypted & deleted after analysis.
                </p>
              </label>
            </div>
          )}

          {/* Textarea Paste */}
          {inputMode === "paste" && (
            <div className="mt-6 space-y-3">
              <textarea
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                placeholder="Paste the full text of your resume here..."
                rows={10}
                className="w-full rounded-xl border bg-background p-4 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button
                onClick={handlePastedScan}
                disabled={loading || !pastedText.trim()}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
              >
                {loading ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Running ATS Simulation...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Analyze Resume Now
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Report Dashboard */}
      {report && (
        <div className="space-y-6">
          {/* Top Score Banner */}
          <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <ScoreGauge
                score={report.overallScore}
                label="ATS Score"
                probabilityBand={report.probabilityBand}
                size="lg"
              />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <h2 className="text-2xl font-bold text-foreground">ATS Compatibility Audit</h2>
                  <Badge variant={report.probabilityBand === "HIGH" ? "success" : report.probabilityBand === "MEDIUM" ? "warning" : "danger"}>
                    {report.probabilityBand} SHORTLIST PROBABILITY
                  </Badge>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                  {report.overallScore >= 85
                    ? "Excellent! Your resume exhibits standard section headers, extractable text, clean contact markers, and consistent chronology."
                    : report.overallScore >= 65
                    ? "Fair parseability. Found minor layout or formatting risks that may cause ATS fields to drop or interleave."
                    : "High risk of parsing failure. Essential sections or text layers were unreadable or non-standard."}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs pt-1">
                  <span className="text-muted-foreground">
                    Estimated Length: <strong>{report.pageEstimate} Page(s)</strong>
                  </span>
                  <span className="text-muted-foreground">
                    Quantified Bullets: <strong>{report.metricsDensity.percentageWithMetrics}%</strong>
                  </span>
                  <span className="text-muted-foreground">
                    Identified Issues: <strong>{report.issues.length}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Actions: "What ATS Sees" & Reset */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full sm:w-auto">
              <Button
                variant="outline"
                size="sm"
                className="border-blue-200 text-blue-700 dark:border-blue-900 dark:text-blue-300 hover:bg-blue-50"
                onClick={() => setIsModalOpen(true)}
              >
                <Eye className="mr-1.5 h-4 w-4" />
                What the ATS Sees
              </Button>
              <Button
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white"
                asChild
              >
                <Link href={`/match?text=${encodeURIComponent(report.rawTextPreview.slice(0, 1500))}`}>
                  Match Against a Job Description
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setReport(null);
                  setFile(null);
                  setPastedText("");
                }}
              >
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                Scan Another Resume
              </Button>
            </div>
          </div>

          {/* Contact & Category Progress Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left 2 cols: Category Progress Bars */}
            <div className="md:col-span-2 bg-card border rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-base text-foreground">Scoring Categories Breakdown</h3>
              <div className="space-y-3.5">
                {Object.entries(report.categories).map(([key, item]) => {
                  const pct = Math.round((item.score / item.maxScore) * 100);
                  const isOk = pct >= 80;
                  const isWarn = pct >= 50 && pct < 80;
                  const color = isOk ? "bg-emerald-500" : isWarn ? "bg-amber-500" : "bg-rose-500";

                  const labelMap: Record<string, string> = {
                    parseability: "Text Parseability & File Integrity",
                    layoutSafety: "Layout & Formatting Safety",
                    sectionHeadings: "Section Heading Recognition",
                    contactInfo: "Contact Information Detection",
                    dateConsistency: "Date Consistency & Chronology",
                    bulletQuality: "Bullet Point Quality & Metrics",
                  };

                  return (
                    <div key={key} className="space-y-1">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-foreground">{labelMap[key] || key}</span>
                        <span className="text-muted-foreground">
                          {item.score} / {item.maxScore} pts ({pct}%)
                        </span>
                      </div>
                      <Progress value={pct} indicatorColor={color} />
                      <div className="text-[11px] text-muted-foreground">{item.details}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right col: Contact Detection & Headings Status */}
            <div className="space-y-6">
              <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-3">
                <h3 className="font-bold text-base text-foreground">Contact Detection</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="truncate">
                      {report.contactDetected.email || <span className="text-rose-500 font-medium">Missing</span>}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{report.contactDetected.phone || <span className="text-amber-500 font-medium">Missing</span>}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{report.contactDetected.location || <span className="text-muted-foreground italic">Not specified</span>}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-muted-foreground" />
                    <span>{report.contactDetected.linkedin || <span className="text-muted-foreground italic">Not specified</span>}</span>
                  </div>
                </div>
              </div>

              <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-3">
                <h3 className="font-bold text-base text-foreground">Recognized Sections</h3>
                <div className="flex flex-wrap gap-1.5">
                  {report.detectedHeadings.map((h) => (
                    <Badge key={h} variant="success" className="capitalize text-[11px]">
                      ✓ {h}
                    </Badge>
                  ))}
                  {report.missingCrucialHeadings.map((h) => (
                    <Badge key={h} variant="danger" className="capitalize text-[11px]">
                      ✗ Missing {h}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Categorized Issues Section */}
          <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b">
              <div>
                <h3 className="font-bold text-lg text-foreground">Detected Issues & Optimization Steps</h3>
                <p className="text-xs text-muted-foreground">
                  Actionable fixes ranked by ATS penalty severity.
                </p>
              </div>

              {/* Severity filter tabs */}
              <div className="flex items-center gap-1.5">
                {(["all", "critical", "warning", "tip"] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setIssueFilter(filter)}
                    className={`px-3 py-1 text-xs font-semibold rounded-lg capitalize transition-colors ${
                      issueFilter === filter
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {filteredIssues?.length === 0 ? (
              <div className="py-8 text-center text-xs text-muted-foreground">
                <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
                No {issueFilter !== "all" ? issueFilter : ""} issues found! Your resume passes this criterion.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredIssues?.map((issue) => {
                  const isCrit = issue.severity === "critical";
                  const isWarn = issue.severity === "warning";
                  const Icon = isCrit ? AlertCircle : isWarn ? AlertTriangle : Lightbulb;
                  const borderClass = isCrit
                    ? "border-rose-200 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/20"
                    : isWarn
                    ? "border-amber-200 dark:border-amber-900/60 bg-amber-50/30 dark:bg-amber-950/20"
                    : "border-blue-200 dark:border-blue-900/60 bg-blue-50/30 dark:bg-blue-950/20";

                  return (
                    <div key={issue.id} className={`p-4 rounded-xl border ${borderClass} space-y-2`}>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Icon className={`h-4 w-4 shrink-0 ${isCrit ? "text-rose-600" : isWarn ? "text-amber-600" : "text-blue-600"}`} />
                          <h4 className="font-bold text-sm text-foreground">{issue.title}</h4>
                        </div>
                        <Badge variant={isCrit ? "danger" : isWarn ? "warning" : "default"} className="text-[10px]">
                          -{issue.deduction} pts
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground pl-6">{issue.message}</p>
                      <div className="ml-6 p-2.5 rounded-lg bg-background border text-xs text-foreground">
                        <span className="font-semibold text-blue-600 dark:text-blue-400">Fix Suggestion: </span>
                        {issue.fixSuggestion}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* "What the ATS Sees" Modal */}
      {report && (
        <AtsPreviewModal
          rawText={report.rawTextPreview}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}
