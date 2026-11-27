import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, ShieldCheck, Zap, Sparkles, HelpCircle } from "lucide-react";

export const metadata = {
  title: `Transparent Pricing Plans - ${BRAND_CONFIG.name}`,
  description:
    "Honest pricing with no surprise renewals. Choose between our Free Plan, Pro Monthly, or our 7-Day Short-Term Job Pack.",
};

export default function PricingPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200">
          Transparent Pricing
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
          Invest in Interviews, Not Subscription Traps
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Unlike competitors that lure you in with \$1 trials and quietly bill \$49 every 4 weeks, we offer straightforward pricing and a 7-day pass for active job hunts.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Free Plan */}
        <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-xl text-foreground">Free Tier</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Perfect for a quick initial health check of your resume.
              </p>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-foreground">\$0</span>
              <span className="text-xs text-muted-foreground">/ forever</span>
            </div>

            <ul className="space-y-2.5 text-xs text-muted-foreground pt-4 border-t">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>1 ATS Compatibility Check / day</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Basic ATS score & issue list</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>"What the ATS sees" raw-text preview</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground/60">
                <X className="h-4 w-4 text-rose-400 shrink-0" />
                <span>Job description match analyzer</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground/60">
                <X className="h-4 w-4 text-rose-400 shrink-0" />
                <span>AI bullet rewriter & tailoring</span>
              </li>
            </ul>
          </div>

          <Button variant="outline" className="w-full" asChild>
            <Link href="/check">Get Started Free</Link>
          </Button>
        </div>

        {/* 7-Day Job Pack (Popular for job hunters!) */}
        <div className="bg-card border-2 border-blue-600 rounded-2xl p-6 sm:p-8 shadow-lg flex flex-col justify-between space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] uppercase font-extrabold px-3 py-1 rounded-bl-lg">
            Most Popular
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-xl text-foreground">7-Day Job Pack</h3>
              <p className="text-xs text-muted-foreground mt-1">
                One-time pass for candidates actively interviewing this week. No auto-renewal.
              </p>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-foreground">\$9</span>
              <span className="text-xs text-muted-foreground">/ one-time payment</span>
            </div>

            <ul className="space-y-2.5 text-xs text-foreground pt-4 border-t">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <strong>Unlimited ATS Scans for 7 days</strong>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Full Job Match & keyword gap reports</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>30 AI Tailor credits (Action-Metric-Result)</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>All 10+ ATS-safe PDF & DOCX templates</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Clean unwatermarked downloads</span>
              </li>
            </ul>
          </div>

          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white" asChild>
            <Link href="/check">Get 7-Day Pass (\$9)</Link>
          </Button>
        </div>

        {/* Pro Monthly */}
        <div className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-xl text-foreground">Pro Monthly</h3>
              <p className="text-xs text-muted-foreground mt-1">
                For continuous career advancement and ongoing application campaigns.
              </p>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-foreground">\$19</span>
              <span className="text-xs text-muted-foreground">/ month</span>
            </div>

            <ul className="space-y-2.5 text-xs text-muted-foreground pt-4 border-t">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Unlimited ATS Scans & Job Matches</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>100 AI Tailoring credits / month</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Manage up to 25 tailored resume versions</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Tailored cover letter generator</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>Cancel easily in 1 click at any time</span>
              </li>
            </ul>
          </div>

          <Button variant="outline" className="w-full" asChild>
            <Link href="/check">Start Pro Monthly</Link>
          </Button>
        </div>
      </div>

      {/* Honesty & Billing Guarantee */}
      <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-muted/30 border text-center space-y-2">
        <div className="flex items-center justify-center gap-2 font-bold text-sm text-foreground">
          <ShieldCheck className="h-5 w-5 text-emerald-600" />
          The {BRAND_CONFIG.name} Billing Guarantee
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Zero dark patterns. No hidden trial renewals. If you buy the 7-day job pack, you will NEVER be billed again unless you manually repurchase. Full refunds within 48 hours if you are unsatisfied.
        </p>
      </div>
    </div>
  );
}
