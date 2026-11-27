import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen, Clock, ShieldCheck } from "lucide-react";

export const metadata = {
  title: `Career & ATS Engineering Blog - ${BRAND_CONFIG.name}`,
  description:
    "Expert articles on ATS resume parsing mechanics, recruiter screening psychology, and honest job search strategies.",
};

interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
}

const ARTICLES: Article[] = [
  {
    slug: "why-canva-resumes-fail-ats",
    title: "Why Graphic Designer Resumes Fail Workday & Taleo (The Multi-Column Trap)",
    excerpt:
      "Canva and visual design tools look stunning to human eyes, but enterprise ATS parsers read across columns, turning your experience into unreadable gibberish. Here's what happens behind the scenes.",
    category: "ATS Mechanics",
    readTime: "5 min read",
    date: "November 2026",
  },
  {
    slug: "the-truth-about-100-percent-ats-scores",
    title: "The Truth About '100% ATS Score' Guarantees in 2026",
    excerpt:
      "Why any product promising a 100% guarantee is being deceptive. How hiring managers actually configure knockout questions, weights, and screening filters.",
    category: "Industry Honesty",
    readTime: "4 min read",
    date: "November 2026",
  },
  {
    slug: "google-xyz-formula-for-resumes",
    title: "Mastering the Google X-Y-Z Formula: Action Verbs and Measurable Results",
    excerpt:
      "Accomplished [X], as measured by [Y], by doing [Z]. A line-by-line guide to transforming weak 'Responsible for' bullets into interview-winning achievement statements.",
    category: "Resume Writing",
    readTime: "6 min read",
    date: "November 2026",
  },
  {
    slug: "workday-vs-greenhouse-parsing-differences",
    title: "Workday vs. Greenhouse vs. Lever: How Different ATS Systems Read Your File",
    excerpt:
      "From legacy relational tables to modern NLP-driven vector search, understand how candidate profiles are created and ranked across the top 5 enterprise ATS platforms.",
    category: "Engineering Deep-Dive",
    readTime: "7 min read",
    date: "November 2026",
  },
];

export default function BlogIndexPage() {
  return (
    <div className="container max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200">
          Career Insights
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
          The ATS & Recruiting Insider
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Deep dives into applicant tracking algorithms, recruiter screening habits, and modern resume optimization.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ARTICLES.map((art) => (
          <div
            key={art.slug}
            className="bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <Badge variant="secondary" className="text-[10px]">
                  {art.category}
                </Badge>
                <span className="text-muted-foreground flex items-center gap-1 text-[11px]">
                  <Clock className="h-3 w-3" /> {art.readTime}
                </span>
              </div>
              <h2 className="text-xl font-bold text-foreground leading-snug">
                <span className="hover:text-blue-600 transition-colors cursor-pointer">
                  {art.title}
                </span>
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {art.excerpt}
              </p>
            </div>

            <div className="pt-3 border-t flex items-center justify-between text-xs">
              <span className="text-muted-foreground">{art.date}</span>
              <span className="text-blue-600 font-semibold flex items-center gap-1 cursor-pointer">
                Read Article <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
