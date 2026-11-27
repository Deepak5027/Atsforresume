import { Metadata } from "next";
import { AtsCheckerView } from "@/components/ats-checker-view";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata: Metadata = {
  title: `Free ATS Resume Checker - ${BRAND_CONFIG.name}`,
  description:
    "Test your resume's ATS compatibility score, identify formatting & parsing risks, and see what ATS parsers like Workday and Taleo extract.",
};

export default function CheckPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <AtsCheckerView />
    </div>
  );
}
