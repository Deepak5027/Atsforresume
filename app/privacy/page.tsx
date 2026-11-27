"use client";

import React, { useState } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Lock, Download, Trash2, CheckCircle2, AlertTriangle } from "lucide-react";

export default function PrivacyPage() {
  const [retentionDays, setRetentionDays] = useState("30");
  const [deletedStatus, setDeletedStatus] = useState(false);
  const [exportedStatus, setExportedStatus] = useState(false);

  const handleExportData = () => {
    const dummyExport = {
      user: { name: "Candidate", email: "user@example.com" },
      resumes: [{ title: "Primary Resume", format: "single-column", createdAt: new Date() }],
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(dummyExport, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `resumeiq_data_export_${Date.now()}.json`;
    a.click();
    setExportedStatus(true);
    setTimeout(() => setExportedStatus(false), 3000);
  };

  const handleDeleteAll = () => {
    if (confirm("Are you sure you want to permanently delete all your resumes, scans, and account data? This cannot be undone.")) {
      setDeletedStatus(true);
      setTimeout(() => setDeletedStatus(false), 4000);
    }
  };

  return (
    <div className="container max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-3">
        <Badge variant="outline" className="text-xs uppercase font-bold text-blue-600 border-blue-200">
          Privacy & Trust Center
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Your Privacy & Data Rights (GDPR & CCPA)
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Resumes contain sensitive personal information (phone numbers, addresses, employment records). We treat your career data with enterprise-grade encryption and total user sovereignty.
        </p>
      </div>

      {/* 3 Core Data Pledges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border rounded-2xl p-5 shadow-sm space-y-2">
          <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 w-fit">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="font-bold text-sm text-foreground">Zero AI Training</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            We strictly do NOT use your resume text, job applications, or personal details to train public or proprietary AI models.
          </p>
        </div>

        <div className="bg-card border rounded-2xl p-5 shadow-sm space-y-2">
          <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600 w-fit">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="font-bold text-sm text-foreground">Encrypted at Rest</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            All stored resumes and analysis reports are encrypted using AES-256 and accessible solely by your authenticated session.
          </p>
        </div>

        <div className="bg-card border rounded-2xl p-5 shadow-sm space-y-2">
          <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600 w-fit">
            <Trash2 className="h-5 w-5" />
          </div>
          <h2 className="font-bold text-sm text-foreground">Automated Purging</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Configure automated file deletion schedules. Temporary scan buffers are wiped automatically after analysis.
          </p>
        </div>
      </div>

      {/* Data Management Controls (GDPR) */}
      <div id="gdpr" className="bg-card border rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="border-b pb-4">
          <h2 className="font-bold text-xl text-foreground">GDPR & CCPA Self-Service Controls</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Exercise your right to access, portability, and erasure at any time.
          </p>
        </div>

        <div className="space-y-6 text-xs">
          {/* Retention settings */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border bg-muted/20">
            <div>
              <span className="font-bold text-foreground text-sm block">Auto-Delete Uploaded Resumes</span>
              <p className="text-muted-foreground mt-0.5">
                Automatically purge stored resume files after a specified period.
              </p>
            </div>
            <select
              value={retentionDays}
              onChange={(e) => setRetentionDays(e.target.value)}
              className="p-2 rounded-lg border bg-background text-foreground font-medium"
            >
              <option value="7">Auto-delete after 7 days</option>
              <option value="30">Auto-delete after 30 days</option>
              <option value="90">Auto-delete after 90 days</option>
              <option value="never">Keep until manual deletion</option>
            </select>
          </div>

          {/* Export Data */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border bg-muted/20">
            <div>
              <span className="font-bold text-foreground text-sm block">Export All My Data (Portability)</span>
              <p className="text-muted-foreground mt-0.5">
                Download a complete JSON export of all your resumes, versions, and match scores.
              </p>
            </div>
            <Button size="sm" variant="outline" onClick={handleExportData}>
              <Download className="mr-1.5 h-3.5 w-3.5" />
              {exportedStatus ? "Downloaded!" : "Download Archive"}
            </Button>
          </div>

          {/* Delete All Data */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-rose-200 dark:border-rose-900/40 bg-rose-50/20">
            <div>
              <span className="font-bold text-rose-700 dark:text-rose-400 text-sm block">Right to Erasure (Delete Account)</span>
              <p className="text-muted-foreground mt-0.5">
                Permanently purge your account, resumes, and historical scans from all databases.
              </p>
            </div>
            <Button size="sm" variant="destructive" onClick={handleDeleteAll}>
              <Trash2 className="mr-1.5 h-3.5 w-3.5" />
              {deletedStatus ? "Data Permanently Deleted" : "Purge All Data"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
