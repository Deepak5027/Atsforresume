import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Scale, Cpu, Search, CheckCircle2, Lock, ArrowRight } from "lucide-react";

export const metadata = {
  title: `Scoring Methodology & Public Standard - ${BRAND_CONFIG.name}`,
  description:
    "How ResumeIQ scores your resume. Learn the exact mathematical formula, ATS parsing parameters, and why we never promise a fake 100% score.",
};

export default function MethodologyPage() {
  return (
    <div className="container max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-3">
        <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200">
          Open Transparency
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          How {BRAND_CONFIG.name} Calculates Your Scores
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          We believe in radical honesty. While other tools claim a magical "100% ATS score" to sell subscriptions, enterprise ATS systems (Workday, Taleo, Greenhouse, Lever) do not possess a single universal rating algorithm. Here is our explainable, multi-layer evaluation methodology.
        </p>
      </div>

      {/* Principle 1: Two Separate Scores */}
      <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-blue-600">
          <Scale className="h-6 w-6" />
          <h2 className="font-bold text-xl text-foreground">1. Two Independent Dimensions</h2>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          A resume can be 100% technically parseable by an ATS bot, but completely mismatched for a specific job. Conversely, a resume can have the exact right skills, but be trapped in an unreadable multi-column format. We evaluate these separately:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-muted/30 border space-y-2">
            <span className="font-bold text-sm text-foreground">ATS Compatibility Score (0 - 100)</span>
            <p className="text-xs text-muted-foreground">
              Evaluates technical parseability: extractable text layer, single-column safety, standard section headings, contact detection, and date formats independent of any job.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-muted/30 border space-y-2">
            <span className="font-bold text-sm text-foreground">Job Match Score (0 - 100)</span>
            <p className="text-xs text-muted-foreground">
              Evaluates contextual alignment with a target Job Description: hard technical skills, soft skills, seniority fit, job title match, and quantifiable impact metrics.
            </p>
          </div>
        </div>
      </div>

      {/* Layer Weights Table */}
      <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-indigo-600">
          <Cpu className="h-6 w-6" />
          <h2 className="font-bold text-xl text-foreground">2. ATS Technical Compatibility Breakdown</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-muted/40 uppercase font-semibold text-muted-foreground border-b">
              <tr>
                <th className="p-3">Category</th>
                <th className="p-3">Weight</th>
                <th className="p-3">Key Criteria</th>
              </tr>
            </thead>
            <tbody className="divide-y text-muted-foreground">
              <tr>
                <td className="p-3 font-semibold text-foreground">Layout & Structure Safety</td>
                <td className="p-3 font-bold text-blue-600">25%</td>
                <td className="p-3">Absence of tables, multi-column blocks, text boxes, and unreadable graphics.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">File & Text Parseability</td>
                <td className="p-3 font-bold text-blue-600">20%</td>
                <td className="p-3">Extractable digital text layer, no flattened scanned images, valid character encoding.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">Bullet Quality & Metrics</td>
                <td className="p-3 font-bold text-blue-600">15%</td>
                <td className="p-3">Action verb leads, quantifiable metrics (%, $, scale), concise scannability.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">Section Heading Recognition</td>
                <td className="p-3 font-bold text-blue-600">15%</td>
                <td className="p-3">Universal headings: Work Experience, Education, Skills, Summary, Certifications.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">Contact Detection in Body</td>
                <td className="p-3 font-bold text-blue-600">15%</td>
                <td className="p-3">Email, telephone number, location, and LinkedIn profile detected in main body text.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-foreground">Date Consistency & Flow</td>
                <td className="p-3 font-bold text-blue-600">10%</td>
                <td className="p-3">Standard chronologic formatting: Month YYYY – Month YYYY or MM/YYYY – Present.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Semantic Matching & Anti-Stuffing */}
      <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <h2 className="font-bold text-xl text-foreground">3. Semantic Matching & Anti-Stuffing Protection</h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Legacy scanners penalize candidates who write "PostgreSQL" when the JD asks for "Postgres". {BRAND_CONFIG.name} utilizes synonym taxonomies and semantic embeddings. If a candidate attempts to game the system by repeating a keyword 15 times, our <strong>Anti-Stuffing Guard</strong> caps score inflation and issues a warning.
        </p>
      </div>

      {/* Bias Guard Policy */}
      <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-emerald-600">
          <Lock className="h-6 w-6" />
          <h2 className="font-bold text-xl text-foreground">4. Our Strict Bias Guard Policy</h2>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Candidate name, gender, age, photo, marital status, nationality, and ethnicity are strictly excluded from all scoring computations. We only score documented competencies, measurable achievements, and technical parseability.
        </p>
      </div>

      <div className="pt-4 flex justify-center">
        <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
          <Link href="/check">
            Test Your Resume Under Our Standard
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
