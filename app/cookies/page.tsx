import React from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: `Cookie Policy - ${BRAND_CONFIG.name}`,
  description: `How ${BRAND_CONFIG.name} utilizes cookies and essential session tracking.`,
};

export default function CookiePage() {
  return (
    <div className="container max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="space-y-2">
        <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200">
          Cookie Policy
        </Badge>
        <h1 className="text-3xl font-extrabold text-foreground">Cookie Policy</h1>
        <p className="text-xs text-muted-foreground">Effective Date: November 2026</p>
      </div>

      <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 text-xs text-muted-foreground leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-bold text-sm text-foreground">1. What Cookies We Use</h2>
          <p>
            {BRAND_CONFIG.name} uses strictly essential cookies for session authentication, security verification, and remembering your theme preference (Light/Dark mode). We do not deploy invasive third-party ad-tracking cookies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-sm text-foreground">2. Managing Cookie Preferences</h2>
          <p>
            You can modify your browser settings to decline all non-essential cookies. Disabling essential session cookies may limit certain interactive features of the Resume Builder and ATS Checker.
          </p>
        </section>
      </div>
    </div>
  );
}
