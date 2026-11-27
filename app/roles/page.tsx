import React from "react";
import Link from "next/link";
import { ROLE_LIBRARY } from "@/data/role-library";
import { BRAND_CONFIG } from "@/config/brand";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Briefcase, ArrowRight, Sparkles, Search, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: `Role Intelligence & ATS Keyword Library (500+ Roles) - ${BRAND_CONFIG.name}`,
  description:
    "Explore ATS-optimized keywords, required skills, high-impact bullet examples, and regional resume tips for top career roles.",
};

export default function RolesIndexPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200">
          Role Intelligence Database
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
          ATS Keywords & Bullet Examples by Role
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Benchmark your resume against vetted role profiles. Discover exactly which hard skills, soft skills, and metric-driven bullet points real ATS parsers and hiring managers expect.
        </p>
      </div>

      {/* Role Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ROLE_LIBRARY.map((role) => (
          <div
            key={role.slug}
            className="bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="text-[11px] font-semibold">
                  {role.industry}
                </Badge>
                {role.isFeatured && (
                  <Badge variant="success" className="text-[10px]">
                    Featured
                  </Badge>
                )}
              </div>
              <h2 className="text-xl font-bold text-foreground">
                <Link href={`/roles/${role.slug}`} className="hover:text-blue-600 transition-colors">
                  {role.title}
                </Link>
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                {role.description}
              </p>

              {/* Skills previews */}
              <div className="pt-2">
                <span className="text-[11px] font-bold text-foreground uppercase tracking-wider block mb-1.5">
                  High-Priority ATS Keywords:
                </span>
                <div className="flex flex-wrap gap-1">
                  {role.requiredSkills.slice(0, 5).map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] bg-muted px-2 py-0.5 rounded-md font-medium text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                  {role.requiredSkills.length > 5 && (
                    <span className="text-[10px] text-muted-foreground self-center">
                      +{role.requiredSkills.length - 5} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {role.seniorityLevels.length} Seniority Levels
              </span>
              <Button size="sm" variant="ghost" asChild className="text-blue-600 hover:text-blue-700">
                <Link href={`/roles/${role.slug}`}>
                  View Guide <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
