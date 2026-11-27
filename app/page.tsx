import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  FileSearch,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Cpu,
  Layers,
  Lock,
  Eye,
  FileCheck,
  Award,
  Zap,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-blue-50/50 via-background to-background dark:from-blue-950/20 py-16 sm:py-24 border-b">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
          {/* Honesty Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 text-xs font-semibold mb-6 shadow-sm border border-blue-200/50 dark:border-blue-800/50">
            <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>Honest ATS Scoring • Zero Fake Guarantees • Explainable AI</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-foreground max-w-4xl leading-[1.15]">
            Get Shortlisted with Real <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">ATS Compatibility</span> & Job Matching
          </h1>

          <p className="mt-5 text-base sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Stop guessing why recruiters aren’t replying. Test your resume against actual enterprise ATS parsers, uncover semantic keyword gaps, and optimize for target roles without AI hallucinations.
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white shadow-md text-base px-8 h-12" asChild>
              <Link href="/check">
                <FileSearch className="mr-2 h-5 w-5" />
                Free Instant ATS Scan
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8 h-12 border-muted-foreground/30" asChild>
              <Link href="/match">
                <Sparkles className="mr-2 h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                Match Job Description
              </Link>
            </Button>
          </div>

          {/* Trust badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Simulates Workday, Taleo, Greenhouse & Lever
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              No Credit Card Required
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-blue-500" />
              Private & GDPR Compliant
            </span>
          </div>

          {/* Interactive Hero Preview Card */}
          <div className="mt-12 w-full max-w-4xl bg-card border rounded-2xl p-6 sm:p-8 shadow-xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 text-xs font-bold rounded-bl-xl tracking-wide uppercase">
              Live Interactive Diagnostic
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-1 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r pb-6 md:pb-0 md:pr-6">
                <div className="relative flex items-center justify-center w-32 h-32">
                  <div className="text-4xl font-extrabold text-emerald-600">88</div>
                  <span className="absolute bottom-4 text-[10px] text-muted-foreground uppercase font-bold">/ 100</span>
                </div>
                <Badge variant="success" className="mt-2 text-xs font-bold uppercase">
                  High Shortlist Odds
                </Badge>
                <span className="text-xs text-muted-foreground mt-1">ATS Compatibility</span>
              </div>

              <div className="md:col-span-2 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-foreground">Technical Parseability (Workday/Taleo)</span>
                  <span className="text-emerald-600 font-bold">100% Safe (Single Column)</span>
                </div>
                <div className="w-full bg-muted/60 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-full"></div>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-foreground">Semantic Skill Match vs Senior Full-Stack JD</span>
                  <span className="text-blue-600 font-bold">84% Matched</span>
                </div>
                <div className="w-full bg-muted/60 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full w-[84%]"></div>
                </div>

                <div className="p-3 bg-muted/30 rounded-xl text-xs space-y-1 border">
                  <div className="font-semibold text-foreground flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                    Key Recommendation:
                  </div>
                  <p className="text-muted-foreground">
                    "Add quantifiable metrics to 2 bullet points in your most recent role to satisfy senior-level impact criteria."
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-muted-foreground">Try it free with your own resume</span>
                  <Button size="sm" asChild>
                    <Link href="/check">
                      Run Diagnostic <ArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 Fatal Flaws of Other Tools vs ResumeIQ */}
      <section className="w-full py-16 sm:py-24 container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="outline" className="text-xs uppercase font-bold tracking-wider text-blue-600 border-blue-200">
            Market Comparison
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Why Traditional Resume Checkers & Builders Fail You
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Most tools sell either pretty designs that crash ATS parsers, or rigid keyword checkers that ruin readability.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4">
            <div className="h-10 w-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <XCircle className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground">The "Canva Trap" (Multi-Column Layouts)</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Graphic-heavy templates with two columns, skill star ratings, and floating text boxes look pretty to humans, but enterprise ATS parsers read across columns, interleaving text into unreadable gibberish.
            </p>
            <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs border border-emerald-200 dark:border-emerald-800">
              <strong>The {BRAND_CONFIG.name} Solution:</strong> 10+ rigorously tested, single-column ATS templates with strict Unicode glyph support.
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4">
            <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground">The "Exact Keyword" Trap (Legacy Scanners)</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Legacy tools penalize you if your resume says "PostgreSQL" and the JD says "Postgres", or "GCP" vs "Google Cloud". Candidates end up stuffing awkward phrases that turn off human recruiters.
            </p>
            <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs border border-emerald-200 dark:border-emerald-800">
              <strong>The {BRAND_CONFIG.name} Solution:</strong> Semantic & taxonomy-aware matching (exact, synonyms, related skills) with anti-stuffing alerts.
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4">
            <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Cpu className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-foreground">The "Hallucinating AI" Trap</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Standard ChatGPT rewrites frequently fabricate degrees, companies, and responsibilities you never held. If discovered in a background check, you face immediate disqualification.
            </p>
            <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs border border-emerald-200 dark:border-emerald-800">
              <strong>The {BRAND_CONFIG.name} Solution:</strong> Strict zero-fabrication boundary. We rephrase your authentic experiences using the Action-Metric-Result formula.
            </div>
          </div>
        </div>
      </section>

      {/* How it Works: 3 Steps */}
      <section className="w-full py-16 bg-muted/20 border-y">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600">
              Simple 3-Step Workflow
            </Badge>
            <h2 className="text-3xl font-extrabold text-foreground">How {BRAND_CONFIG.name} Gets You Shortlisted</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card border rounded-2xl p-6 shadow-sm relative">
              <div className="text-3xl font-extrabold text-blue-600 mb-3">01</div>
              <h3 className="font-bold text-lg text-foreground mb-2">Upload or Build</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Upload your existing PDF or DOCX, or build from scratch in our step-by-step wizard. See "What the ATS sees" instantly.
              </p>
            </div>

            <div className="bg-card border rounded-2xl p-6 shadow-sm relative">
              <div className="text-3xl font-extrabold text-blue-600 mb-3">02</div>
              <h3 className="font-bold text-lg text-foreground mb-2">Analyze Job Match</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Paste the job description or pick your target role. Our hybrid engine identifies hard/soft skill gaps and checks seniority alignment.
              </p>
            </div>

            <div className="bg-card border rounded-2xl p-6 shadow-sm relative">
              <div className="text-3xl font-extrabold text-blue-600 mb-3">03</div>
              <h3 className="font-bold text-lg text-foreground mb-2">Tailor & Export</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Optimize your bullet points with measurable impact. Review changes in a side-by-side diff and export clean ATS-safe PDF or DOCX.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillars */}
      <section className="w-full py-16 sm:py-24 container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600">
              Dual Perspective
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Optimized for Bots <span className="text-blue-600">and</span> Human Hiring Managers
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Passing the ATS is only step one. After the software parses your resume, a human recruiter spends an average of 6 seconds deciding whether to call you for an interview.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">ATS Compatibility Score: </strong>
                  <span className="text-muted-foreground">Checks parsing integrity, date standard formats, headers, and contact detection.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Recruiter 6-Second Glance: </strong>
                  <span className="text-muted-foreground">Evaluates top-third impact, bullet scannability, and quantified metric density.</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-foreground">Role Intelligence Library: </strong>
                  <span className="text-muted-foreground">Access 500+ curated roles across tech, finance, marketing, and healthcare with proven bullet templates.</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                <Link href="/match">
                  Try Job Match Analyzer
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Visual Showcase Card */}
          <div className="bg-card border rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b">
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-blue-600" />
                <span className="font-bold text-sm text-foreground">Recruiter 6-Second Simulation</span>
              </div>
              <Badge variant="success" className="text-xs">
                Skimmability: Excellent
              </Badge>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                <span className="font-bold text-emerald-800 dark:text-emerald-300">✓ Top Third Impression:</span>
                <p className="text-muted-foreground mt-0.5">
                  Senior title clearly stated in headline. Target competencies (TypeScript, Next.js, AWS) visible in under 2 seconds.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                <span className="font-bold text-blue-800 dark:text-blue-300">✓ Quantified Impact Density:</span>
                <p className="text-muted-foreground mt-0.5">
                  75% of bullet points lead with strong action verbs and include metrics (latency reduced by 42%, 2.4M active users).
                </p>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                <span className="font-bold text-amber-800 dark:text-amber-300">⚠ Seniority Alignment:</span>
                <p className="text-muted-foreground mt-0.5">
                  Role requests Kubernetes container orchestration. Mentioned in skills, but recommend adding 1 project bullet detailing cluster management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="w-full py-16 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Stop Submitting Resumes into the Black Hole
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Run a free ATS compatibility audit in under 30 seconds. See exactly what Workday and Taleo extract from your file.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-bold h-12 px-8" asChild>
              <Link href="/check">Scan Your Resume Free</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 font-medium h-12 px-8" asChild>
              <Link href="/builder">Build ATS-Safe Resume</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
