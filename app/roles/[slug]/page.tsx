import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ROLE_LIBRARY } from "@/data/role-library";
import { BRAND_CONFIG } from "@/config/brand";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Briefcase,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Globe,
  FileText,
  AlertCircle,
  Copy,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const role = ROLE_LIBRARY.find((r) => r.slug === slug);
  if (!role) return { title: "Role Not Found" };

  return {
    title: `${role.title} Resume Guide & ATS Keywords (2026) - ${BRAND_CONFIG.name}`,
    description: `Complete guide to writing an ATS-friendly resume for ${role.title}. Includes must-have technical keywords, bullet point examples, and country formatting tips.`,
  };
}

export default async function RoleDetailPage({ params }: Props) {
  const { slug } = await params;
  const role = ROLE_LIBRARY.find((r) => r.slug === slug);

  if (!role) notFound();

  return (
    <div className="container max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/roles" className="hover:text-foreground">
          Role Intelligence
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">{role.title}</span>
      </div>

      {/* Hero */}
      <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            {role.industry}
          </Badge>
          <Badge variant="outline" className="text-xs text-blue-600 border-blue-200">
            ATS-Optimized Guide
          </Badge>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          {role.title} Resume Guide & ATS Keywords
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
          {role.description}
        </p>

        {/* Quick CTAs */}
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
            <Link href={`/match?title=${encodeURIComponent(role.title)}`}>
              <Sparkles className="mr-1.5 h-4 w-4" />
              Match Resume Against this Role
            </Link>
          </Button>
          <Button size="sm" variant="outline" asChild>
            <Link href="/builder">
              <FileText className="mr-1.5 h-4 w-4" />
              Build Resume for this Role
            </Link>
          </Button>
        </div>
      </div>

      {/* Required Keywords & Skills */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-3">
          <h2 className="font-bold text-base text-foreground flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            Core Required Hard Skills
          </h2>
          <p className="text-xs text-muted-foreground">
            Must appear naturally in your experience bullets or dedicated skills section.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {role.requiredSkills.map((s) => (
              <Badge key={s} variant="success" className="text-xs">
                {s}
              </Badge>
            ))}
          </div>
        </div>

        <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-3">
          <h2 className="font-bold text-base text-foreground flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-500" />
            High-Frequency Keywords & Methodologies
          </h2>
          <p className="text-xs text-muted-foreground">
            Terms frequently indexed by enterprise ATS scanners in job descriptions.
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {role.commonKeywords.map((k) => (
              <Badge key={k} variant="secondary" className="text-xs">
                {k}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* High-Impact Bullet Point Examples */}
      <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="border-b pb-3">
          <h2 className="font-bold text-xl text-foreground">
            Proven ATS Bullet Point Examples (Action + Metric + Result)
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Copy and adapt these proven templates with your actual metrics. Never fabricate experience.
          </p>
        </div>

        <div className="space-y-3">
          {role.sampleBullets.map((bullet, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-muted/30 border text-xs leading-relaxed space-y-2">
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-[10px] text-muted-foreground">TEMPLATE #{idx + 1}</span>
                <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                  High Impact Metric
                </span>
              </div>
              <p className="text-foreground">{bullet}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Country Specific Tips */}
      <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="border-b pb-3 flex items-center gap-2">
          <Globe className="h-5 w-5 text-blue-600" />
          <div>
            <h2 className="font-bold text-xl text-foreground">Regional Formatting & Legal Nuances</h2>
            <p className="text-xs text-muted-foreground">
              ATS norms vary significantly across countries. Review before sending applications abroad.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(role.countrySpecificTips).map(([country, tip]) => (
            <div key={country} className="p-4 rounded-xl border bg-card text-xs space-y-1">
              <span className="font-bold text-foreground uppercase tracking-wide">
                {country === "US" ? "🇺🇸 United States" : country === "UK" ? "🇬🇧 United Kingdom" : country === "CA" ? "🇨🇦 Canada" : country === "IN" ? "🇮🇳 India" : country === "UAE" ? "🇦🇪 United Arab Emirates" : country === "DE" ? "🇩🇪 Germany" : country}
              </span>
              <p className="text-muted-foreground leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
