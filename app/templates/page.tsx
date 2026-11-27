import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, AlertTriangle, ArrowRight, CheckCircle2, FileText, Sparkles } from "lucide-react";

export const metadata = {
  title: `ATS-Safe Resume Templates Gallery - ${BRAND_CONFIG.name}`,
  description:
    "Explore 10+ battle-tested, single-column ATS templates optimized for Workday, Taleo, Greenhouse, and Lever parsers.",
};

interface TemplateItem {
  id: string;
  name: string;
  category: "ATS_SAFE" | "DESIGNER_RISKY";
  atsRating: "100% ATS Safe" | "ATS Risk Warning";
  description: string;
  idealFor: string;
  tags: string[];
}

const TEMPLATES: TemplateItem[] = [
  {
    id: "classic-ats",
    name: "Classic ATS Standard",
    category: "ATS_SAFE",
    atsRating: "100% ATS Safe",
    description: "Strict single-column layout with horizontal section rules and universal heading hierarchy.",
    idealFor: "Software Engineers, Tech, Finance, Consulting",
    tags: ["Single Column", "Standard Fonts", "No Graphics", "Calibri/Arial"],
  },
  {
    id: "executive-serif",
    name: "Executive Leadership",
    category: "ATS_SAFE",
    atsRating: "100% ATS Safe",
    description: "Clean Georgia serif styling tailored for VP, Director, and C-suite management candidates.",
    idealFor: "Executives, Directors, Operations, Legal",
    tags: ["Georgia Serif", "Metric Focus", "Single Column"],
  },
  {
    id: "modern-minimal",
    name: "Modern Minimalist",
    category: "ATS_SAFE",
    atsRating: "100% ATS Safe",
    description: "Crisp contemporary typography with subtle date alignments that parse cleanly.",
    idealFor: "Product Managers, Growth, Startups, Product Designers",
    tags: ["Inter Sans", "Clean Spacing", "Single Column"],
  },
  {
    id: "tech-compact",
    name: "Technical Compact",
    category: "ATS_SAFE",
    atsRating: "100% ATS Safe",
    description: "High data-density template designed to fit maximum skills and project repositories.",
    idealFor: "Full-Stack Devs, DevOps, ML Engineers, Data Scientists",
    tags: ["High Density", "Code & Skills", "Single Column"],
  },
  {
    id: "academic-chrono",
    name: "Academic & Research Chrono",
    category: "ATS_SAFE",
    atsRating: "100% ATS Safe",
    description: "Optimized for publication lists, research grants, patents, and multiple degree programs.",
    idealFor: "PhD Candidates, Scientists, Professors, R&D",
    tags: ["Publications", "Chronological", "Single Column"],
  },
  {
    id: "europass-clean",
    name: "European Standard (Europass Compatible)",
    category: "ATS_SAFE",
    atsRating: "100% ATS Safe",
    description: "European Union format honoring language proficiency levels (CEFR A1-C2).",
    idealFor: "EU Job Markets, Germany, Netherlands, France",
    tags: ["CEFR Languages", "EU Format", "Single Column"],
  },
  {
    id: "entry-level-fresh",
    name: "Early Career & Graduate",
    category: "ATS_SAFE",
    atsRating: "100% ATS Safe",
    description: "Places education, coursework, and personal projects at the top for candidates under 2 years experience.",
    idealFor: "Recent Graduates, Career Changers, Internships",
    tags: ["Project Forward", "Education First", "1 Page Strict"],
  },
  {
    id: "creative-sidebar",
    name: "Designer Multi-Column (High ATS Risk)",
    category: "DESIGNER_RISKY",
    atsRating: "ATS Risk Warning",
    description: "Two-column visual layout with colored sidebar. Excellent for emailing directly to humans, but risky for automated ATS parsers.",
    idealFor: "Direct Human Emailing, Creative Portfolios",
    tags: ["Two Columns", "Graphic Sidebar", "Not Recommended for Workday"],
  },
  {
    id: "infographic-profile",
    name: "Infographic Visual (High ATS Risk)",
    category: "DESIGNER_RISKY",
    atsRating: "ATS Risk Warning",
    description: "Features visual skill rating bars and icons. Workday and Taleo will fail to index the ratings.",
    idealFor: "Graphic Designers, In-Person Interviews",
    tags: ["Skill Bars", "Visual Elements", "Fails Enterprise Parsers"],
  },
];

export default function TemplatesPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200">
          Template Library
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
          Battle-Tested, ATS-Safe Templates
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Every template below is rigorously audited against real Workday, Taleo, and Greenhouse parsers. Single-column layouts with standard font mappings ensure zero dropped sections.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEMPLATES.map((tmpl) => {
          const isSafe = tmpl.category === "ATS_SAFE";

          return (
            <div
              key={tmpl.id}
              className={`bg-card border rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-5 transition-all ${
                isSafe ? "hover:border-blue-400" : "border-amber-300 dark:border-amber-900 bg-amber-50/10"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  {isSafe ? (
                    <Badge variant="success" className="text-[11px] font-bold">
                      <ShieldCheck className="mr-1 h-3.5 w-3.5" />
                      {tmpl.atsRating}
                    </Badge>
                  ) : (
                    <Badge variant="destructive" className="text-[11px] font-bold">
                      <AlertTriangle className="mr-1 h-3.5 w-3.5" />
                      {tmpl.atsRating}
                    </Badge>
                  )}
                </div>

                {/* Thumbnail Wireframe Preview */}
                <div className="h-44 w-full rounded-xl bg-muted/30 border border-dashed flex flex-col p-4 justify-between font-mono text-[9px] text-muted-foreground overflow-hidden">
                  <div className="text-center pb-2 border-b">
                    <div className="h-2.5 w-24 bg-foreground/60 rounded mx-auto mb-1"></div>
                    <div className="h-1.5 w-32 bg-muted-foreground/40 rounded mx-auto"></div>
                  </div>
                  <div className="space-y-1.5 py-1">
                    <div className="h-2 w-16 bg-blue-500/70 rounded"></div>
                    <div className="h-1.5 w-full bg-muted-foreground/30 rounded"></div>
                    <div className="h-1.5 w-5/6 bg-muted-foreground/30 rounded"></div>
                  </div>
                  <div className="space-y-1.5 pt-1 border-t">
                    <div className="h-2 w-16 bg-blue-500/70 rounded"></div>
                    <div className="h-1.5 w-4/5 bg-muted-foreground/30 rounded"></div>
                  </div>
                </div>

                <h3 className="font-bold text-lg text-foreground">{tmpl.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{tmpl.description}</p>
                <div className="text-[11px] text-muted-foreground">
                  <strong>Ideal for:</strong> {tmpl.idealFor}
                </div>
              </div>

              <div className="pt-3 border-t flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {tmpl.tags.slice(0, 2).map((t) => (
                    <span key={t} className="text-[10px] bg-muted px-2 py-0.5 rounded font-medium text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <Button size="sm" asChild>
                  <Link href={`/builder?template=${tmpl.id}`}>
                    Use Template <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
