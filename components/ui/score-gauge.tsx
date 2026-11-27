"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "./badge";

interface ScoreGaugeProps {
  score: number;
  label: string;
  size?: "sm" | "md" | "lg";
  probabilityBand?: "LOW" | "MEDIUM" | "HIGH";
  showProbability?: boolean;
  className?: string;
}

export function ScoreGauge({
  score,
  label,
  size = "md",
  probabilityBand,
  showProbability = true,
  className,
}: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  // Color logic
  const isHigh = score >= 85;
  const isMed = score >= 65 && score < 85;

  const strokeColor = isHigh ? "#10B981" : isMed ? "#F59E0B" : "#EF4444";
  const badgeVariant = isHigh ? "success" : isMed ? "warning" : "danger";
  const badgeText =
    probabilityBand || (isHigh ? "HIGH SHORTLIST ODDS" : isMed ? "MEDIUM SHORTLIST ODDS" : "LOW SHORTLIST ODDS");

  // Dimensions
  const dim = size === "sm" ? 90 : size === "lg" ? 170 : 130;
  const strokeWidth = size === "sm" ? 7 : size === "lg" ? 12 : 9;
  const radius = (dim - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className={cn("flex flex-col items-center justify-center text-center", className)}>
      <div className="relative flex items-center justify-center" style={{ width: dim, height: dim }}>
        <svg className="rotate-[-90deg] transition-all" width={dim} height={dim}>
          {/* Background circle */}
          <circle
            cx={dim / 2}
            cy={dim / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="transparent"
            className="text-muted/30"
          />
          {/* Progress circle */}
          <circle
            cx={dim / 2}
            cy={dim / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            style={{
              transition: "stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          />
        </svg>

        {/* Center label */}
        <div className="absolute flex flex-col items-center justify-center">
          <span
            className={cn(
              "font-extrabold tracking-tight transition-colors",
              size === "sm" ? "text-xl" : size === "lg" ? "text-4xl" : "text-3xl"
            )}
            style={{ color: strokeColor }}
          >
            {animatedScore}
          </span>
          <span className="text-[10px] uppercase font-semibold text-muted-foreground">/ 100</span>
        </div>
      </div>

      <div className="mt-2 font-semibold text-sm text-foreground">{label}</div>

      {showProbability && (
        <div className="mt-1">
          <Badge variant={badgeVariant} className="text-[11px] font-bold px-2.5 py-0.5 uppercase tracking-wide">
            {badgeText}
          </Badge>
        </div>
      )}
    </div>
  );
}
