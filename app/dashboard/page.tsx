"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreGauge } from "@/components/ui/score-gauge";
import {
  FileText,
  Briefcase,
  Plus,
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Kanban,
  CheckSquare,
  TrendingUp,
} from "lucide-react";

interface ApplicationItem {
  id: string;
  company: string;
  title: string;
  status: "SAVED" | "APPLIED" | "INTERVIEWING" | "OFFER" | "REJECTED";
  matchScore: number;
  appliedDate: string;
}

const INITIAL_APPLICATIONS: ApplicationItem[] = [
  {
    id: "app-1",
    company: "InnovateX Labs",
    title: "Senior Full-Stack Engineer",
    status: "INTERVIEWING",
    matchScore: 88,
    appliedDate: "3 days ago",
  },
  {
    id: "app-2",
    company: "Stripe",
    title: "Backend Infrastructure Engineer",
    status: "APPLIED",
    matchScore: 92,
    appliedDate: "5 days ago",
  },
  {
    id: "app-3",
    company: "Datadog",
    title: "Senior Cloud Engineer",
    status: "SAVED",
    matchScore: 84,
    appliedDate: "Saved yesterday",
  },
  {
    id: "app-4",
    company: "Scale AI",
    title: "Full-Stack Software Engineer",
    status: "OFFER",
    matchScore: 95,
    appliedDate: "2 weeks ago",
  },
];

export default function DashboardPage() {
  const [apps, setApps] = useState<ApplicationItem[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("resumeiq_applications");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {}
      }
    }
    return INITIAL_APPLICATIONS;
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [newCompany, setNewCompany] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newStatus, setNewStatus] = useState<ApplicationItem["status"]>("SAVED");

  const saveApps = (newApps: ApplicationItem[]) => {
    setApps(newApps);
    if (typeof window !== "undefined") {
      localStorage.setItem("resumeiq_applications", JSON.stringify(newApps));
    }
  };

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.trim() || !newTitle.trim()) return;

    const newItem: ApplicationItem = {
      id: `app-${Date.now()}`,
      company: newCompany.trim(),
      title: newTitle.trim(),
      status: newStatus,
      matchScore: Math.floor(Math.random() * 20) + 78,
      appliedDate: "Just added",
    };

    saveApps([newItem, ...apps]);
    setNewCompany("");
    setNewTitle("");
    setShowAddModal(false);
  };

  const moveStatus = (id: string, nextStatus: ApplicationItem["status"]) => {
    const updated = apps.map((a) => (a.id === id ? { ...a, status: nextStatus } : a));
    saveApps(updated);
  };

  const deleteApp = (id: string) => {
    const updated = apps.filter((a) => a.id !== id);
    saveApps(updated);
  };

  const statuses = ["SAVED", "APPLIED", "INTERVIEWING", "OFFER", "REJECTED"] as const;

  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Top Welcome Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Candidate Job Hunt Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Track your ATS scores, tailored resume versions, and application progress.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button size="sm" variant="outline" onClick={() => setShowAddModal(true)}>
            <Plus className="mr-1.5 h-4 w-4" />
            Add Application
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
            <Link href="/builder">
              <Sparkles className="mr-1.5 h-4 w-4" />
              Build Resume
            </Link>
          </Button>
        </div>
      </div>

      {/* Overview Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border rounded-2xl p-5 shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground font-semibold uppercase">Average ATS Score</span>
          <div className="text-3xl font-extrabold text-emerald-600">89 / 100</div>
          <p className="text-[11px] text-muted-foreground">High parseability rate</p>
        </div>

        <div className="bg-card border rounded-2xl p-5 shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground font-semibold uppercase">Active Applications</span>
          <div className="text-3xl font-extrabold text-foreground">{apps.length}</div>
          <p className="text-[11px] text-muted-foreground">Across 4 stages</p>
        </div>

        <div className="bg-card border rounded-2xl p-5 shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground font-semibold uppercase">Interview Rate</span>
          <div className="text-3xl font-extrabold text-blue-600">50%</div>
          <p className="text-[11px] text-emerald-600 font-semibold">+35% above industry average</p>
        </div>

        <div className="bg-card border rounded-2xl p-5 shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground font-semibold uppercase">AI Tailor Credits</span>
          <div className="text-3xl font-extrabold text-indigo-600">28 / 30</div>
          <p className="text-[11px] text-muted-foreground">Reset in 5 days</p>
        </div>
      </div>

      {/* Applied Jobs Tracker (Kanban Board) */}
      <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-3 border-b">
          <div className="flex items-center gap-2">
            <Kanban className="h-5 w-5 text-blue-600" />
            <h2 className="font-bold text-lg text-foreground">Application Tracker (Kanban)</h2>
          </div>
          <span className="text-xs text-muted-foreground">Drag or update stage</span>
        </div>

        {/* 5 Column Board */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {statuses.map((status) => {
            const items = apps.filter((a) => a.status === status);
            const statusLabel =
              status === "SAVED"
                ? "Saved Jobs"
                : status === "APPLIED"
                ? "Applied"
                : status === "INTERVIEWING"
                ? "Interviewing"
                : status === "OFFER"
                ? "Offers Received"
                : "Rejected";

            const badgeColor =
              status === "OFFER"
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : status === "INTERVIEWING"
                ? "bg-blue-50 text-blue-700 border-blue-200"
                : "bg-muted text-muted-foreground";

            return (
              <div key={status} className="bg-muted/20 border rounded-xl p-3 space-y-3 min-h-[220px]">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs uppercase tracking-wide text-foreground">
                    {statusLabel}
                  </span>
                  <span className="text-[10px] font-bold bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {items.map((app) => (
                    <div
                      key={app.id}
                      className="bg-card border rounded-xl p-3 shadow-xs hover:shadow transition-shadow space-y-2 text-xs relative group"
                    >
                      <div className="flex items-start justify-between">
                        <div className="font-bold text-foreground">{app.company}</div>
                        <button
                          onClick={() => deleteApp(app.id)}
                          className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-rose-500 transition-opacity"
                        >
                          ×
                        </button>
                      </div>
                      <div className="text-muted-foreground text-[11px] line-clamp-1">{app.title}</div>
                      <div className="flex items-center justify-between pt-1 border-t text-[10px]">
                        <span className="font-bold text-emerald-600">Match: {app.matchScore}%</span>
                        <select
                          value={app.status}
                          onChange={(e) => moveStatus(app.id, e.target.value as any)}
                          className="bg-muted text-[10px] rounded px-1 py-0.5 border"
                        >
                          <option value="SAVED">Saved</option>
                          <option value="APPLIED">Applied</option>
                          <option value="INTERVIEWING">Interview</option>
                          <option value="OFFER">Offer</option>
                          <option value="REJECTED">Rejected</option>
                        </select>
                      </div>
                    </div>
                  ))}

                  {items.length === 0 && (
                    <div className="h-20 flex items-center justify-center text-[11px] text-muted-foreground/60 italic">
                      Empty
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* My Resumes List & Improvement Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Resumes List (2 cols) */}
        <div className="md:col-span-2 bg-card border rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b">
            <h2 className="font-bold text-lg text-foreground">My Resumes & Versions</h2>
            <Button size="sm" variant="outline" asChild>
              <Link href="/builder">
                <Plus className="mr-1 h-3.5 w-3.5" /> New Version
              </Link>
            </Button>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-xl border bg-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">Alexander Chen - Full-Stack AWS Resume</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Updated today • Template: Classic ATS • Format: Single-column
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant="success" className="text-xs">
                  ATS Score: 92/100
                </Badge>
                <Button size="sm" asChild>
                  <Link href="/builder">Edit</Link>
                </Button>
              </div>
            </div>

            <div className="p-4 rounded-xl border bg-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">Alexander Chen - DevOps Focus</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Updated 4 days ago • Template: Technical Compact
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant="success" className="text-xs">
                  ATS Score: 87/100
                </Badge>
                <Button size="sm" variant="outline" asChild>
                  <Link href="/builder">Edit</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Improvement Checklist (1 col) */}
        <div className="bg-card border rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b">
            <CheckSquare className="h-4 w-4 text-emerald-600" />
            <h2 className="font-bold text-base text-foreground">Interview Readiness Checklist</h2>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>ATS Technical Compatibility above 85</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>No table or multi-column layout risks</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Contact info detected in body text</span>
            </div>
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
              <span className="text-foreground font-semibold">
                Add 1 metric bullet to oldest role
              </span>
            </div>
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
              <span className="text-foreground font-semibold">
                Match resume against 2 more target JDs
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Add Job Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-card border rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="font-bold text-lg text-foreground">Add New Application</h3>
            <form onSubmit={handleAddJob} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold block mb-1">Company Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Google, Stripe, Datadog"
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  className="w-full p-2.5 rounded-lg border bg-background"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Job Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Software Engineer"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2.5 rounded-lg border bg-background"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Initial Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as any)}
                  className="w-full p-2.5 rounded-lg border bg-background"
                >
                  <option value="SAVED">Saved</option>
                  <option value="APPLIED">Applied</option>
                  <option value="INTERVIEWING">Interviewing</option>
                  <option value="OFFER">Offer Received</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t">
                <Button type="button" variant="outline" size="sm" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Add Application
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
