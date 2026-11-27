import React from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: `Terms of Service - ${BRAND_CONFIG.name}`,
  description: `Terms and conditions for utilizing the ${BRAND_CONFIG.name} platform and resume optimization services.`,
};

export default function TermsPage() {
  return (
    <div className="container max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="space-y-2">
        <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200">
          Legal Agreement
        </Badge>
        <h1 className="text-3xl font-extrabold text-foreground">Terms of Service</h1>
        <p className="text-xs text-muted-foreground">Effective Date: November 2026</p>
      </div>

      <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 text-xs text-muted-foreground leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-bold text-sm text-foreground">1. Honest Service Commitment</h2>
          <p>
            {BRAND_CONFIG.name} provides resume diagnostic scores (ATS Compatibility Score and Job Match Score) based on common applicant tracking system parsing behaviors and natural language processing. {BRAND_CONFIG.honestyGuarantee.disclaimer}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-sm text-foreground">2. User Responsibility & Authenticity</h2>
          <p>
            Users are solely responsible for ensuring that all information, achievements, educational credentials, and employment history included in their resumes are accurate and truthful. {BRAND_CONFIG.name} prohibits the fabrication of credentials.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-sm text-foreground">3. Subscription & Billing Transparency</h2>
          <p>
            All subscriptions, job passes, and charges are billed transparently with explicit consent. Users on recurring plans may cancel at any time with a single click in their account settings.
          </p>
        </section>
      </div>
    </div>
  );
}
