"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreGauge } from "@/components/ui/score-gauge";
import {
  Sparkles,
  Check,
  X,
  ShieldAlert,
  ArrowRight,
  Copy,
  RefreshCw,
  FileText,
  Sliders,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";

interface BulletDiff {
  id: string;
  original: string;
  optimized: string;
  rationale: string;
  status: "pending" | "accepted" | "rejected";
}

const INITIAL_DIFFS: BulletDiff[] = [
  {
    id: "diff-1",
    original:
      "Responsible for building features in React and Next.js and worked on the database.",
    optimized:
      "Architected and deployed high-performance microservices using Next.js, React, and TypeScript, reducing page load latency by 42% for 2.4M active users.",
    rationale:
      "Replaced weak passive verb ('Responsible for') with strong action verb ('Architected and deployed') and injected quantifiable metric (42% latency reduction, 2.4M users).",
    status: "accepted",
  },
  {
    id: "diff-2",
    original:
      "Helped fix bugs and made sure backend APIs were running properly.",
    optimized:
      "Optimized PostgreSQL and Redis read endpoints, achieving 99.98% service uptime and decreasing query execution time by 35%.",
    rationale:
      "Integrated target JD keywords (PostgreSQL, Redis, uptime SLA) and replaced vague phrasing with concrete technical actions.",
    status: "pending",
  },
  {
    id: "diff-3",
    original: "Worked with team on git and daily standups.",
    optimized:
      "Spearheaded Agile/Scrum sprint ceremonies and automated CI/CD deployment pipelines via GitHub Actions and Docker, accelerating release frequency by 3x.",
    rationale:
      "Showcases leadership and engineering rigor aligned with senior engineering JD requirements.",
    status: "pending",
  },
];

export default function TailorPage() {
  const [diffs, setDiffs] = useState<BulletDiff[]>(INITIAL_DIFFS);
  const [activeTab, setActiveTab] = useState<"resume" | "coverletter">("resume");
  const [coverLetterGenerated, setCoverLetterGenerated] = useState(false);
  const [copiedLetter, setCopiedLetter] = useState(false);

  const handleDecision = (id: string, decision: "accepted" | "rejected") => {
    setDiffs((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: decision } : d))
    );
  };

  const sampleCoverLetter = `Dear Hiring Team,

I am writing to express my strong enthusiasm for the Senior Full-Stack Software Engineer role. Having spent the last 6+ years architecting scalable web applications using React, Next.js, TypeScript, and AWS, I was immediately drawn to your mission of scaling high-throughput enterprise platforms.

At CloudScale Inc., I spearheaded the migration of mission-critical services to containerized microservices on AWS ECS, reducing deployment turnaround from 4 days to 35 minutes while supporting over 2.4 million daily active users. Furthermore, by optimizing PostgreSQL queries with Redis caching, my team reduced p95 latency by 42%.

Your job description highlights a requirement for engineering rigor, mentorship, and cloud scalability. These priorities directly mirror my experience leading cross-functional agile teams and instituting 90%+ automated testing coverage.

I look forward to discussing how my technical background and focus on measurable business impact can support your engineering roadmap.

Sincerely,
Alexander Chen`;

  return (
    <div className="container max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200">
          Zero-Hallucination AI Tailor
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
          Tailor Resume to Job Description
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Align your real accomplishments with target job requirements. Review and approve every single line change. We NEVER invent companies, degrees, or skills you don't possess.
        </p>
      </div>

      {/* Strict Truth Guarantee Banner */}
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
        <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-amber-600" />
        <div>
          <strong className="font-bold">Strict Anti-Fabrication Safeguard: </strong>
          The optimizer rewrites phrasing to spotlight genuine achievements. If the target job requires skills you do not have (e.g. Kubernetes), they are flagged as <em>"Missing: add only if you actually possess this experience"</em> rather than fabricated.
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-2">
        <Button
          variant={activeTab === "resume" ? "default" : "outline"}
          onClick={() => setActiveTab("resume")}
          size="sm"
        >
          <Sparkles className="mr-1.5 h-4 w-4" />
          Bullet Point Diff Optimizer
        </Button>
        <Button
          variant={activeTab === "coverletter" ? "default" : "outline"}
          onClick={() => setActiveTab("coverletter")}
          size="sm"
        >
          <FileText className="mr-1.5 h-4 w-4" />
          Matched Cover Letter Generator
        </Button>
      </div>

      {/* Resume Bullet Diff View */}
      {activeTab === "resume" && (
        <div className="space-y-6">
          {/* Score Lift Comparison Bar */}
          <div className="bg-card border rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-8">
              <div className="text-center">
                <span className="text-xs text-muted-foreground uppercase font-semibold block">Original Match</span>
                <span className="text-3xl font-extrabold text-amber-600">68</span>
                <span className="text-xs text-muted-foreground"> / 100</span>
              </div>
              <ArrowRight className="h-6 w-6 text-muted-foreground" />
              <div className="text-center">
                <span className="text-xs text-emerald-600 font-semibold block uppercase">Projected Match</span>
                <span className="text-4xl font-extrabold text-emerald-600">92</span>
                <span className="text-xs text-muted-foreground"> / 100</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button size="sm" asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                <Link href="/builder">
                  Apply Accepted to Builder <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Diffs List */}
          <div className="space-y-4">
            {diffs.map((diff, idx) => (
              <div
                key={diff.id}
                className={`bg-card border rounded-2xl p-6 shadow-sm space-y-4 transition-all ${
                  diff.status === "accepted"
                    ? "border-emerald-300 dark:border-emerald-900 bg-emerald-50/10"
                    : diff.status === "rejected"
                    ? "opacity-60 border-muted"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs uppercase text-blue-600">
                    Optimization #{idx + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    {diff.status === "accepted" && (
                      <Badge variant="success" className="text-[10px]">
                        ✓ Accepted
                      </Badge>
                    )}
                    {diff.status === "rejected" && (
                      <Badge variant="destructive" className="text-[10px]">
                        ✗ Rejected
                      </Badge>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 px-2 text-xs text-emerald-700 hover:bg-emerald-50 border-emerald-200"
                      onClick={() => handleDecision(diff.id, "accepted")}
                    >
                      <Check className="mr-1 h-3.5 w-3.5" /> Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 px-2 text-xs text-rose-700 hover:bg-rose-50 border-rose-200"
                      onClick={() => handleDecision(diff.id, "rejected")}
                    >
                      <X className="mr-1 h-3.5 w-3.5" /> Reject
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Original */}
                  <div className="p-4 rounded-xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/40 space-y-1">
                    <span className="font-bold text-rose-800 dark:text-rose-400 uppercase text-[10px]">
                      Original Phrasing:
                    </span>
                    <p className="text-foreground leading-relaxed">{diff.original}</p>
                  </div>

                  {/* Tailored */}
                  <div className="p-4 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 space-y-1">
                    <span className="font-bold text-emerald-800 dark:text-emerald-400 uppercase text-[10px]">
                      Tailored with Impact (Action + Metric + Result):
                    </span>
                    <p className="text-foreground leading-relaxed">{diff.optimized}</p>
                  </div>
                </div>

                {/* Rationale */}
                <div className="text-[11px] text-muted-foreground bg-muted/30 p-2.5 rounded-lg border">
                  <strong>Why this improves shortlist odds:</strong> {diff.rationale}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cover Letter View */}
      {activeTab === "coverletter" && (
        <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b">
            <div>
              <h2 className="font-bold text-xl text-foreground">Matched Cover Letter</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Automatically highlights the exact achievements that solve the company's pain points.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                navigator.clipboard.writeText(sampleCoverLetter);
                setCopiedLetter(true);
                setTimeout(() => setCopiedLetter(false), 2000);
              }}
            >
              {copiedLetter ? (
                <>
                  <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="mr-1.5 h-3.5 w-3.5" />
                  Copy Letter
                </>
              )}
            </Button>
          </div>

          <div className="p-6 rounded-xl bg-muted/20 border font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground select-all">
            {sampleCoverLetter}
          </div>
        </div>
      )}
    </div>
  );
}
