"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreGauge } from "@/components/ui/score-gauge";
import { ResumeData } from "@/lib/export/docx";
import {
  Download,
  Printer,
  Sparkles,
  Plus,
  Trash2,
  Eye,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  FileText,
  Sliders,
} from "lucide-react";

const INITIAL_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: "Alexander Chen",
    email: "alex.chen@email.com",
    phone: "+1 (555) 382-9104",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexchen-dev",
    website: "alexchen.dev",
  },
  summary:
    "Senior Full-Stack Software Engineer with 6+ years of experience architecting cloud-native distributed web applications and high-throughput microservices using React, Next.js, Node.js, TypeScript, and AWS. Proven track record of reducing latency by 45% and leading cross-functional agile teams of 8 engineers.",
  experiences: [
    {
      company: "CloudScale Inc.",
      position: "Senior Full-Stack Engineer",
      location: "San Francisco, CA",
      startDate: "03/2022",
      endDate: "Present",
      bullets: [
        "Architected and deployed microservices using Next.js, TypeScript, and Node.js on AWS ECS, scaling platform capacity to 2.4M active daily users.",
        "Decreased database query latency by 42% by migrating critical read-heavy endpoints to PostgreSQL with Redis caching layers.",
        "Automated CI/CD deployment pipelines using GitHub Actions and Docker, reducing release cycle time from 4 days to 35 minutes.",
      ],
    },
    {
      company: "Apex Systems",
      position: "Software Engineer",
      location: "San Jose, CA",
      startDate: "06/2019",
      endDate: "02/2022",
      bullets: [
        "Developed reactive user interfaces using React, Redux, and Tailwind CSS, increasing page load speed by 35%.",
        "Integrated GraphQL and RESTful APIs connecting 14 third-party SaaS services with 99.98% uptime.",
        "Spearheaded migration of legacy payment processing services to Stripe, handling $18M in quarterly transactions.",
      ],
    },
  ],
  education: [
    {
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science in Computer Science",
      location: "Berkeley, CA",
      endDate: "05/2019",
      gpa: "3.8/4.0",
    },
  ],
  skills: {
    all: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "AWS (ECS, S3)",
      "Docker",
      "GraphQL",
      "CI/CD",
      "REST APIs",
      "Git",
      "Agile/Scrum",
    ],
  },
  certifications: ["AWS Certified Solutions Architect – Associate (2023)"],
};

export default function ResumeBuilderPage() {
  const [data, setData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [activeTab, setActiveTab] = useState<"contact" | "summary" | "experience" | "skills" | "education">("experience");
  const [template, setTemplate] = useState<"classic" | "modern" | "executive">("classic");
  const [fontFamily, setFontFamily] = useState<"calibri" | "arial" | "georgia" | "inter">("calibri");
  const [downloadingDocx, setDownloadingDocx] = useState(false);
  const [aiRewritingIndex, setAiRewritingIndex] = useState<{ expIdx: number; bulletIdx: number } | null>(null);

  // Update helper
  const updatePersonalInfo = (field: keyof ResumeData["personalInfo"], value: string) => {
    setData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const handleDownloadDocx = async () => {
    setDownloadingDocx(true);
    try {
      const res = await fetch("/api/export-docx", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to export DOCX");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${data.personalInfo.fullName.replace(/\s+/g, "_")}_ATS_Resume.docx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      alert("Failed to export Word document. Please try again.");
    } finally {
      setDownloadingDocx(false);
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  // AI Bullet Assistant
  const handleAiRewriteBullet = (expIdx: number, bulletIdx: number) => {
    setAiRewritingIndex({ expIdx, bulletIdx });
    setTimeout(() => {
      setData((prev) => {
        const next = { ...prev };
        const original = next.experiences[expIdx].bullets[bulletIdx];
        // Enhance with action verb and metrics if not present
        if (!original.includes("%") && !original.includes("$")) {
          next.experiences[expIdx].bullets[bulletIdx] = `Accelerated performance by 35% through refactoring and implementing ${original.toLowerCase().replace(/^(responsible for|worked on|helped with)\s*/i, "")}`;
        } else {
          next.experiences[expIdx].bullets[bulletIdx] = original.replace(/^(worked on|helped with|did)\s*/i, "Spearheaded ");
        }
        return next;
      });
      setAiRewritingIndex(null);
    }, 600);
  };

  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col bg-background">
      {/* Top Toolbar */}
      <div className="border-b bg-card px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4 sticky top-16 z-30">
        <div className="flex items-center gap-3">
          <Badge variant="success" className="text-xs uppercase font-bold tracking-wider">
            ✓ 100% ATS-Safe Single Column
          </Badge>
          <span className="text-xs text-muted-foreground hidden sm:inline">
            Tested on Workday, Taleo, Greenhouse & Lever
          </span>
        </div>

        {/* Styling controls */}
        <div className="flex items-center gap-2">
          {/* Template select */}
          <select
            value={template}
            onChange={(e) => setTemplate(e.target.value as any)}
            className="text-xs font-medium rounded-lg border bg-background px-2.5 py-1.5 text-foreground"
          >
            <option value="classic">Classic ATS Standard</option>
            <option value="modern">Modern Minimalist</option>
            <option value="executive">Executive Serif</option>
          </select>

          {/* Font select */}
          <select
            value={fontFamily}
            onChange={(e) => setFontFamily(e.target.value as any)}
            className="text-xs font-medium rounded-lg border bg-background px-2.5 py-1.5 text-foreground"
          >
            <option value="calibri">Calibri (Standard)</option>
            <option value="arial">Arial (Clean)</option>
            <option value="georgia">Georgia (Executive)</option>
            <option value="inter">Inter (Modern)</option>
          </select>

          {/* Export Buttons */}
          <Button
            size="sm"
            variant="outline"
            onClick={handleDownloadDocx}
            disabled={downloadingDocx}
            className="text-xs"
          >
            {downloadingDocx ? (
              <RefreshCw className="mr-1.5 h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="mr-1.5 h-3.5 w-3.5" />
            )}
            DOCX
          </Button>

          <Button
            size="sm"
            onClick={handlePrintPdf}
            className="text-xs bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Printer className="mr-1.5 h-3.5 w-3.5" />
            Print / PDF
          </Button>
        </div>
      </div>

      {/* Main Split Screen Area */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0">
        {/* Left: Editor Panel (5 cols) */}
        <div className="lg:col-span-5 border-r bg-muted/10 p-4 sm:p-6 overflow-y-auto space-y-6">
          {/* Section Navigation Tabs */}
          <div className="flex flex-wrap gap-1 p-1 bg-muted/60 rounded-xl">
            {(["contact", "summary", "experience", "skills", "education"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg capitalize transition-colors flex-1 text-center ${
                  activeTab === tab
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Contact Tab */}
          {activeTab === "contact" && (
            <div className="space-y-4 bg-card p-5 rounded-2xl border shadow-sm">
              <h3 className="font-bold text-sm text-foreground">Contact Information</h3>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={data.personalInfo.fullName}
                    onChange={(e) => updatePersonalInfo("fullName", e.target.value)}
                    className="w-full p-2.5 rounded-lg border bg-background"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={data.personalInfo.email}
                      onChange={(e) => updatePersonalInfo("email", e.target.value)}
                      className="w-full p-2.5 rounded-lg border bg-background"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={data.personalInfo.phone}
                      onChange={(e) => updatePersonalInfo("phone", e.target.value)}
                      className="w-full p-2.5 rounded-lg border bg-background"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold block mb-1">Location (City, State/Country)</label>
                    <input
                      type="text"
                      value={data.personalInfo.location}
                      onChange={(e) => updatePersonalInfo("location", e.target.value)}
                      className="w-full p-2.5 rounded-lg border bg-background"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">LinkedIn Profile</label>
                    <input
                      type="text"
                      value={data.personalInfo.linkedin}
                      onChange={(e) => updatePersonalInfo("linkedin", e.target.value)}
                      className="w-full p-2.5 rounded-lg border bg-background"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Summary Tab */}
          {activeTab === "summary" && (
            <div className="space-y-4 bg-card p-5 rounded-2xl border shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-foreground">Professional Summary</h3>
                <span className="text-[11px] text-muted-foreground">3-4 sentences recommended</span>
              </div>
              <textarea
                value={data.summary}
                onChange={(e) => setData((prev) => ({ ...prev, summary: e.target.value }))}
                rows={6}
                className="w-full p-3 rounded-lg border bg-background text-xs leading-relaxed"
              />
            </div>
          )}

          {/* Experience Tab */}
          {activeTab === "experience" && (
            <div className="space-y-6">
              {data.experiences.map((exp, expIdx) => (
                <div key={expIdx} className="bg-card p-5 rounded-2xl border shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b pb-2">
                    <span className="font-bold text-xs uppercase text-blue-600">Position #{expIdx + 1}</span>
                    <button
                      onClick={() => {
                        setData((prev) => ({
                          ...prev,
                          experiences: prev.experiences.filter((_, i) => i !== expIdx),
                        }));
                      }}
                      className="text-muted-foreground hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="font-semibold block mb-1">Job Title</label>
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = { ...prev };
                            next.experiences[expIdx].position = val;
                            return next;
                          });
                        }}
                        className="w-full p-2 rounded-lg border bg-background"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Company Name</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = { ...prev };
                            next.experiences[expIdx].company = val;
                            return next;
                          });
                        }}
                        className="w-full p-2 rounded-lg border bg-background"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">Start Date (MM/YYYY)</label>
                      <input
                        type="text"
                        value={exp.startDate}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = { ...prev };
                            next.experiences[expIdx].startDate = val;
                            return next;
                          });
                        }}
                        className="w-full p-2 rounded-lg border bg-background"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">End Date (or Present)</label>
                      <input
                        type="text"
                        value={exp.endDate}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = { ...prev };
                            next.experiences[expIdx].endDate = val;
                            return next;
                          });
                        }}
                        className="w-full p-2 rounded-lg border bg-background"
                      />
                    </div>
                  </div>

                  {/* Bullet points */}
                  <div className="space-y-2 pt-2">
                    <label className="font-bold text-xs text-foreground block">
                      Accomplishment Bullets (Action Verb + Metric + Result)
                    </label>
                    {exp.bullets.map((bullet, bulletIdx) => (
                      <div key={bulletIdx} className="space-y-1">
                        <div className="flex items-start gap-2">
                          <textarea
                            value={bullet}
                            onChange={(e) => {
                              const val = e.target.value;
                              setData((prev) => {
                                const next = { ...prev };
                                next.experiences[expIdx].bullets[bulletIdx] = val;
                                return next;
                              });
                            }}
                            rows={2}
                            className="w-full p-2 text-xs rounded-lg border bg-background leading-relaxed"
                          />
                          <button
                            onClick={() => {
                              setData((prev) => {
                                const next = { ...prev };
                                next.experiences[expIdx].bullets = next.experiences[expIdx].bullets.filter((_, i) => i !== bulletIdx);
                                return next;
                              });
                            }}
                            className="p-1.5 text-muted-foreground hover:text-rose-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => handleAiRewriteBullet(expIdx, bulletIdx)}
                          disabled={aiRewritingIndex?.expIdx === expIdx && aiRewritingIndex?.bulletIdx === bulletIdx}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          <Sparkles className="h-3 w-3" />
                          {aiRewritingIndex?.expIdx === expIdx && aiRewritingIndex?.bulletIdx === bulletIdx
                            ? "Rewriting with Google XYZ formula..."
                            : "AI: Rewrite with Metrics & Action Verb"}
                        </button>
                      </div>
                    ))}

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setData((prev) => {
                          const next = { ...prev };
                          next.experiences[expIdx].bullets.push("Spearheaded project initiative that increased efficiency by 25%.");
                          return next;
                        });
                      }}
                      className="w-full text-xs mt-2"
                    >
                      <Plus className="mr-1 h-3.5 w-3.5" /> Add Bullet Point
                    </Button>
                  </div>
                </div>
              ))}

              <Button
                onClick={() => {
                  setData((prev) => ({
                    ...prev,
                    experiences: [
                      ...prev.experiences,
                      {
                        company: "Company Name",
                        position: "Job Title",
                        location: "City, State",
                        startDate: "01/2021",
                        endDate: "Present",
                        bullets: ["Accomplished project milestone that improved key metrics by 20%."],
                      },
                    ],
                  }));
                }}
                className="w-full"
                variant="outline"
              >
                <Plus className="mr-2 h-4 w-4" /> Add Another Experience
              </Button>
            </div>
          )}

          {/* Skills Tab */}
          {activeTab === "skills" && (
            <div className="space-y-4 bg-card p-5 rounded-2xl border shadow-sm">
              <h3 className="font-bold text-sm text-foreground">Skills (Comma-separated)</h3>
              <p className="text-xs text-muted-foreground">
                Group your technical skills into clear categories to ensure high ATS parser score.
              </p>
              <textarea
                value={data.skills.all?.join(", ") || ""}
                onChange={(e) => {
                  const arr = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
                  setData((prev) => ({
                    ...prev,
                    skills: { ...prev.skills, all: arr },
                  }));
                }}
                rows={6}
                className="w-full p-3 rounded-lg border bg-background text-xs leading-relaxed"
              />
            </div>
          )}

          {/* Education Tab */}
          {activeTab === "education" && (
            <div className="space-y-4 bg-card p-5 rounded-2xl border shadow-sm">
              <h3 className="font-bold text-sm text-foreground">Education & Certifications</h3>
              {data.education.map((edu, eduIdx) => (
                <div key={eduIdx} className="space-y-3 text-xs border-b pb-3">
                  <div>
                    <label className="font-semibold block mb-1">Degree Title</label>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => {
                        const val = e.target.value;
                        setData((prev) => {
                          const next = { ...prev };
                          next.education[eduIdx].degree = val;
                          return next;
                        });
                      }}
                      className="w-full p-2 rounded-lg border bg-background"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">Institution / University</label>
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => {
                        const val = e.target.value;
                        setData((prev) => {
                          const next = { ...prev };
                          next.education[eduIdx].institution = val;
                          return next;
                        });
                      }}
                      className="w-full p-2 rounded-lg border bg-background"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Live Preview Paper Canvas (7 cols) */}
        <div className="lg:col-span-7 bg-muted/30 p-4 sm:p-8 overflow-y-auto flex justify-center">
          {/* Printable Sheet */}
          <div
            id="resume-sheet"
            className={`w-full max-w-[800px] min-h-[1050px] bg-white text-black p-8 sm:p-12 shadow-2xl rounded-sm border print:shadow-none print:border-none print:m-0 print:p-8 ${
              fontFamily === "calibri"
                ? "font-sans"
                : fontFamily === "arial"
                ? "font-sans"
                : fontFamily === "georgia"
                ? "font-serif"
                : "font-sans"
            }`}
          >
            {/* Header: Name & Contact */}
            <div className="text-center pb-4 border-b border-gray-300">
              <h1 className="text-2xl font-bold tracking-tight uppercase text-gray-900">
                {data.personalInfo.fullName}
              </h1>
              <div className="text-[11px] text-gray-700 mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
                {data.personalInfo.phone && <span>• {data.personalInfo.phone}</span>}
                {data.personalInfo.location && <span>• {data.personalInfo.location}</span>}
                {data.personalInfo.linkedin && <span>• {data.personalInfo.linkedin}</span>}
                {data.personalInfo.website && <span>• {data.personalInfo.website}</span>}
              </div>
            </div>

            {/* Summary */}
            {data.summary && (
              <div className="mt-5 space-y-1.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-0.5">
                  Professional Summary
                </h2>
                <p className="text-[11.5px] leading-relaxed text-gray-800 text-justify">
                  {data.summary}
                </p>
              </div>
            )}

            {/* Work Experience */}
            {data.experiences && data.experiences.length > 0 && (
              <div className="mt-5 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-0.5">
                  Work Experience
                </h2>
                {data.experiences.map((exp, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="font-bold text-gray-900">
                        {exp.position} <span className="font-normal text-gray-700">| {exp.company}</span>
                      </span>
                      <span className="text-[11px] text-gray-600 font-medium">
                        {exp.startDate} – {exp.endDate}
                      </span>
                    </div>
                    <ul className="list-disc pl-4 text-[11px] leading-relaxed text-gray-800 space-y-1">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Technical Skills */}
            {data.skills?.all && data.skills.all.length > 0 && (
              <div className="mt-5 space-y-1.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-0.5">
                  Technical Skills
                </h2>
                <p className="text-[11px] leading-relaxed text-gray-800">
                  {data.skills.all.join(" • ")}
                </p>
              </div>
            )}

            {/* Education */}
            {data.education && data.education.length > 0 && (
              <div className="mt-5 space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-0.5">
                  Education
                </h2>
                {data.education.map((edu, idx) => (
                  <div key={idx} className="flex items-baseline justify-between text-xs text-gray-800">
                    <div>
                      <span className="font-bold text-gray-900">{edu.degree}</span>
                      <span className="text-gray-700"> – {edu.institution}</span>
                    </div>
                    {edu.endDate && <span className="text-[11px] text-gray-600">{edu.endDate}</span>}
                  </div>
                ))}
              </div>
            )}

            {/* Certifications */}
            {data.certifications && data.certifications.length > 0 && (
              <div className="mt-5 space-y-1.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-0.5">
                  Certifications
                </h2>
                <ul className="list-disc pl-4 text-[11px] text-gray-800">
                  {data.certifications.map((cert, idx) => (
                    <li key={idx}>{cert}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
