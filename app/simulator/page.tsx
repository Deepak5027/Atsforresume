"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreGauge } from "@/components/ui/score-gauge";
import { GOOD_ATS_RESUME, PROBLEMATIC_RESUME } from "@/data/sample-resumes";
import {
  Cpu,
  Eye,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Sparkles,
  ArrowRight,
  RefreshCw,
  GitCompare,
} from "lucide-react";

export default function SimulatorPage() {
  const [selectedResume, setSelectedResume] = useState(GOOD_ATS_RESUME);
  const [activeTab, setActiveTab] = useState<"fields" | "ab_test" | "batch">("fields");

  // Simulated extracted fields from parser
  const extracted = {
    candidateName: "Alexander Chen",
    email: "alex.chen@email.com",
    phone: "+1 (555) 382-9104",
    location: "San Francisco, CA",
    detectedExperienceYears: 6.2,
    parsedRoles: [
      {
        title: "Senior Full-Stack Engineer",
        company: "CloudScale Inc.",
        dates: "03/2022 – Present",
        status: "Parsed OK",
      },
      {
        title: "Software Engineer",
        company: "Apex Systems",
        dates: "06/2019 – 02/2022",
        status: "Parsed OK",
      },
    ],
    topIndexedSkills: ["TypeScript", "React", "Next.js", "Node.js", "AWS", "PostgreSQL", "Docker", "Redis"],
    unrecognizedTokens: 0,
    parserConfidence: "98% (High)",
  };

  return (
    <div className="container max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200">
          ATS Parsing Simulator
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
          Enterprise ATS Engine Simulator
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          See exactly how parsing algorithms convert your resume document into structured database tables in Workday, Greenhouse, Taleo, and Lever.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-2">
        <Button
          variant={activeTab === "fields" ? "default" : "outline"}
          onClick={() => setActiveTab("fields")}
          size="sm"
        >
          <Cpu className="mr-1.5 h-4 w-4" />
          Extracted Entity Fields
        </Button>
        <Button
          variant={activeTab === "ab_test" ? "default" : "outline"}
          onClick={() => setActiveTab("ab_test")}
          size="sm"
        >
          <GitCompare className="mr-1.5 h-4 w-4" />
          A/B Resume Compare
        </Button>
        <Button
          variant={activeTab === "batch" ? "default" : "outline"}
          onClick={() => setActiveTab("batch")}
          size="sm"
        >
          <Sparkles className="mr-1.5 h-4 w-4" />
          Batch 3-Job Matcher
        </Button>
      </div>

      {/* Tab 1: Extracted Entity Fields */}
      {activeTab === "fields" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left 2 cols: Database Schema View */}
            <div className="md:col-span-2 bg-card border rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b">
                <div className="flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-blue-600" />
                  <h2 className="font-bold text-base text-foreground">ATS Structured Entity Record</h2>
                </div>
                <Badge variant="success" className="text-xs">
                  Confidence: {extracted.parserConfidence}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-muted/20 border space-y-1">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Candidate Name</span>
                  <div className="font-bold text-foreground text-sm">{extracted.candidateName}</div>
                </div>
                <div className="p-3 rounded-xl bg-muted/20 border space-y-1">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Contact Email</span>
                  <div className="font-bold text-foreground text-sm">{extracted.email}</div>
                </div>
                <div className="p-3 rounded-xl bg-muted/20 border space-y-1">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Phone Number</span>
                  <div className="font-bold text-foreground text-sm">{extracted.phone}</div>
                </div>
                <div className="p-3 rounded-xl bg-muted/20 border space-y-1">
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Location</span>
                  <div className="font-bold text-foreground text-sm">{extracted.location}</div>
                </div>
              </div>

              {/* Parsed Work History */}
              <div className="space-y-2 pt-2">
                <span className="font-bold text-xs uppercase text-foreground">Parsed Work History (Chronological)</span>
                {extracted.parsedRoles.map((role, idx) => (
                  <div key={idx} className="p-3 rounded-xl border bg-card flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-foreground">{role.title}</span>
                      <span className="text-muted-foreground"> @ {role.company}</span>
                      <div className="text-[11px] text-muted-foreground mt-0.5">{role.dates}</div>
                    </div>
                    <Badge variant="success" className="text-[10px]">
                      {role.status}
                    </Badge>
                  </div>
                ))}
              </div>

              {/* Indexed Skills */}
              <div className="space-y-2 pt-2">
                <span className="font-bold text-xs uppercase text-foreground">Automatically Indexed Skills Array</span>
                <div className="flex flex-wrap gap-1.5">
                  {extracted.topIndexedSkills.map((s) => (
                    <Badge key={s} variant="secondary" className="text-xs">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Right col: Recruiter Impression */}
            <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b">
                <Eye className="h-5 w-5 text-indigo-600" />
                <h3 className="font-bold text-base text-foreground">Recruiter First Impression</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                "Solid candidate profile for a Senior Full-Stack role. Demonstrated track record with Next.js, Node.js, and AWS with clear metric statements (42% latency cut, 2.4M users)."
              </p>
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300">
                <strong>Hiring Verdict:</strong> High probability of advancement to screening interview.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: A/B Resume Compare */}
      {activeTab === "ab_test" && (
        <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b">
            <div>
              <h2 className="font-bold text-lg text-foreground">A/B Compare Two Resume Versions</h2>
              <p className="text-xs text-muted-foreground">
                Compare which resume version yields superior ATS scores and recruiter impact.
              </p>
            </div>
            <Badge variant="outline" className="text-xs">
              Direct Benchmark
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl border bg-muted/10 space-y-3">
              <span className="font-bold text-xs uppercase text-foreground block">Version A (Full-Stack Standard)</span>
              <div className="text-2xl font-extrabold text-emerald-600">92 / 100 ATS Score</div>
              <p className="text-xs text-muted-foreground">
                Single-column, 75% bullets with metrics, standard headings, clear contact line.
              </p>
            </div>
            <div className="p-5 rounded-2xl border bg-muted/10 space-y-3">
              <span className="font-bold text-xs uppercase text-foreground block">Version B (Creative Two-Column)</span>
              <div className="text-2xl font-extrabold text-amber-600">64 / 100 ATS Score</div>
              <p className="text-xs text-muted-foreground">
                Two-column layout causes column interleaving in Taleo; skills progress bars are ignored.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Batch 3-Job Matcher */}
      {activeTab === "batch" && (
        <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b pb-3">
            <h2 className="font-bold text-lg text-foreground">Batch Job Match Benchmark (3 Postings at Once)</h2>
            <p className="text-xs text-muted-foreground">
              Evaluate how your single master resume performs across different target openings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl border bg-card space-y-2">
              <span className="font-bold text-foreground">Posting 1: Senior Full-Stack Engineer</span>
              <div className="text-2xl font-extrabold text-emerald-600">88% Match</div>
              <p className="text-muted-foreground">Missing: GraphQL</p>
            </div>
            <div className="p-4 rounded-xl border bg-card space-y-2">
              <span className="font-bold text-foreground">Posting 2: Lead Frontend Architect</span>
              <div className="text-2xl font-extrabold text-blue-600">82% Match</div>
              <p className="text-muted-foreground">Missing: Web Vitals</p>
            </div>
            <div className="p-4 rounded-xl border bg-card space-y-2">
              <span className="font-bold text-foreground">Posting 3: Backend Systems Engineer</span>
              <div className="text-2xl font-extrabold text-amber-600">71% Match</div>
              <p className="text-muted-foreground">Missing: Kubernetes, Kafka</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
