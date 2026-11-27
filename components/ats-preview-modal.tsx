"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check, Eye, AlertTriangle, FileText, X } from "lucide-react";

interface AtsPreviewModalProps {
  rawText: string;
  isOpen: boolean;
  onClose: () => void;
}

export function AtsPreviewModal({ rawText, isOpen, onClose }: AtsPreviewModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl rounded-xl border bg-card p-6 shadow-2xl flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-600">
              <Eye className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground">What the ATS Actually Sees</h3>
              <p className="text-xs text-muted-foreground">
                Raw plain-text extracted stream ingested by Workday, Taleo, Greenhouse & Lever bots.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-muted-foreground hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Notice banner */}
        <div className="my-3 flex items-start gap-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
          <div>
            <strong>Why this matters:</strong> ATS parsers strip all colors, styling, columns, and graphics.
            If your email, dates, or bullet points appear scrambled or missing below, the ATS rejected or misplaced them!
          </div>
        </div>

        {/* Monospace Raw Text Viewer */}
        <div className="flex-1 overflow-auto rounded-lg border bg-muted/40 p-4 font-mono text-xs leading-relaxed text-foreground select-all whitespace-pre-wrap">
          {rawText || "No text could be extracted. The document might be an unselectable scanned image."}
        </div>

        {/* Footer actions */}
        <div className="mt-4 pt-3 border-t flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {rawText.length} characters • {rawText.split(/\s+/).filter(Boolean).length} words
          </span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check className="mr-1.5 h-3.5 w-3.5 text-emerald-600" />
                  Copied Text
                </>
              ) : (
                <>
                  <Copy className="mr-1.5 h-3.5 w-3.5" />
                  Copy Plain Text
                </>
              )}
            </Button>
            <Button size="sm" onClick={onClose}>
              Done
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
