import { Metadata } from "next";
import { Suspense } from "react";
import { JobMatchView } from "@/components/job-match-view";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata: Metadata = {
  title: `Job Match & Keyword Gap Analyzer - ${BRAND_CONFIG.name}`,
  description:
    "Match your resume against any job description. Uncover missing hard and soft skills, check seniority alignment, and simulate the recruiter 6-second scan.",
};

export default function MatchPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Suspense fallback={<div className="p-10 text-center text-sm text-muted-foreground">Loading Job Match Analyzer...</div>}>
        <JobMatchView />
      </Suspense>
    </div>
  );
}
