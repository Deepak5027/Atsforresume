"use client";

import React, { useState } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Cpu,
  DollarSign,
  ShieldAlert,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search,
} from "lucide-react";

export default function AdminPage() {
  const [featureFlags, setFeatureFlags] = useState({
    enableAiTailor: true,
    enableDocxExport: true,
    enableGoogleOAuth: true,
    enableStripePayments: true,
    strictAntiStuffingPenalty: true,
  });

  const toggleFlag = (key: keyof typeof featureFlags) => {
    setFeatureFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="container max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b">
        <div>
          <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200 mb-1">
            Admin Console
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {BRAND_CONFIG.name} Platform Administration
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Monitor system usage, AI costs, abuse prevention, and feature toggles.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="success" className="text-xs">
            System Status: Operational
          </Badge>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border rounded-2xl p-5 shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground uppercase font-bold flex items-center gap-1.5">
            <Users className="h-4 w-4 text-blue-600" />
            Total Registered Users
          </span>
          <div className="text-3xl font-extrabold text-foreground">1,482</div>
          <span className="text-[11px] text-emerald-600 font-semibold">+18% this week</span>
        </div>

        <div className="bg-card border rounded-2xl p-5 shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground uppercase font-bold flex items-center gap-1.5">
            <Cpu className="h-4 w-4 text-indigo-600" />
            Total Scans Processed
          </span>
          <div className="text-3xl font-extrabold text-foreground">9,840</div>
          <span className="text-[11px] text-muted-foreground">Avg latency: 310ms</span>
        </div>

        <div className="bg-card border rounded-2xl p-5 shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground uppercase font-bold flex items-center gap-1.5">
            <DollarSign className="h-4 w-4 text-emerald-600" />
            Monthly Recurring Revenue
          </span>
          <div className="text-3xl font-extrabold text-emerald-600">\$4,820</div>
          <span className="text-[11px] text-muted-foreground">342 active subscribers</span>
        </div>

        <div className="bg-card border rounded-2xl p-5 shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground uppercase font-bold flex items-center gap-1.5">
            <DollarSign className="h-4 w-4 text-amber-600" />
            Total AI Inference Cost
          </span>
          <div className="text-3xl font-extrabold text-foreground">\$148.20</div>
          <span className="text-[11px] text-muted-foreground">Avg \$0.015 / scan</span>
        </div>
      </div>

      {/* Feature Flags & Abuse Monitoring */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Feature Flags */}
        <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b">
            <Sliders className="h-5 w-5 text-blue-600" />
            <h2 className="font-bold text-base text-foreground">Live Feature Flags</h2>
          </div>

          <div className="space-y-3 text-xs">
            {Object.entries(featureFlags).map(([key, enabled]) => (
              <div key={key} className="flex items-center justify-between p-3 rounded-xl border bg-muted/20">
                <span className="font-semibold text-foreground font-mono">{key}</span>
                <button
                  onClick={() => toggleFlag(key as any)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                    enabled ? "bg-emerald-500 text-white" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {enabled ? "ACTIVE" : "DISABLED"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Abuse & Security Monitoring */}
        <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b">
            <ShieldAlert className="h-5 w-5 text-rose-600" />
            <h2 className="font-bold text-base text-foreground">Abuse & Security Monitoring</h2>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl border bg-rose-50/30 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/40 space-y-1">
              <div className="flex items-center justify-between font-bold text-rose-700 dark:text-rose-400">
                <span>Rate Limit Exceeded (IP 194.26.29.X)</span>
                <span>2 mins ago</span>
              </div>
              <p className="text-muted-foreground">
                Blocked 45 rapid ATS scan requests within 10 seconds. Automated mitigation active.
              </p>
            </div>

            <div className="p-3 rounded-xl border bg-amber-50/30 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/40 space-y-1">
              <div className="flex items-center justify-between font-bold text-amber-700 dark:text-amber-400">
                <span>Keyword Stuffing Alert</span>
                <span>15 mins ago</span>
              </div>
              <p className="text-muted-foreground">
                Candidate repeated "Kubernetes" 24 times (8.2% of words). Over-optimization warning issued.
              </p>
            </div>

            <div className="p-3 rounded-xl border bg-muted/20 space-y-1">
              <div className="flex items-center justify-between font-semibold text-foreground">
                <span>File Upload Quarantine</span>
                <span>1 hour ago</span>
              </div>
              <p className="text-muted-foreground">
                1 file rejected: Exceeded 5MB limit (6.4MB PDF).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
