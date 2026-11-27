import React from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { ShieldCheck, Lock, Sparkles, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/20 text-muted-foreground text-sm">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand info */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-sm">
                {BRAND_CONFIG.logo.symbol}
              </div>
              <span className="font-bold text-base text-foreground">{BRAND_CONFIG.name}</span>
            </Link>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {BRAND_CONFIG.tagline}. Purpose-built for serious job seekers aiming to pass ATS parsers and impress real hiring managers.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              <ShieldCheck className="h-4 w-4" />
              <span>No Fake Guarantees • 100% Transparent</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5" />
              <span>We never train public AI on your personal data</span>
            </div>
          </div>

          {/* Product links */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">Product</h4>
            <ul className="space-y-2 text-xs">
              {siteConfig.footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-foreground transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">Resources & Guides</h4>
            <ul className="space-y-2 text-xs">
              {siteConfig.footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-foreground transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Trust */}
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">Trust & Compliance</h4>
            <ul className="space-y-2 text-xs">
              {siteConfig.footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-foreground transition-colors">
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 p-3 rounded-lg bg-background border text-[11px] leading-tight">
              <span className="font-semibold text-foreground">ATS Compliance Note:</span> Enterprise systems (Workday, Taleo, Greenhouse) do not issue public pass/fail scores. We measure factual parseability & JD alignment.
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.legalName}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <Sparkles className="h-3.5 w-3.5 text-blue-500" /> for modern job seekers worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
