import { BRAND_CONFIG } from "./brand";

export const siteConfig = {
  ...BRAND_CONFIG,
  mainNav: [
    { title: "ATS Checker", href: "/check" },
    { title: "Job Matcher", href: "/match" },
    { title: "Resume Builder", href: "/builder" },
    { title: "Templates", href: "/templates" },
    { title: "Role Library", href: "/roles" },
    { title: "Pricing", href: "/pricing" },
  ],
  footerLinks: {
    product: [
      { title: "Free ATS Checker", href: "/check" },
      { title: "Job Match Analyzer", href: "/match" },
      { title: "Resume Builder", href: "/builder" },
      { title: "ATS Resume Templates", href: "/templates" },
      { title: "Pricing Plans", href: "/pricing" },
    ],
    resources: [
      { title: "Role Intelligence (500+)", href: "/roles" },
      { title: "Scoring Methodology", href: "/methodology" },
      { title: "Career Blog", href: "/blog" },
      { title: "ATS Simulator", href: "/simulator" },
    ],
    legal: [
      { title: "Privacy Policy", href: "/privacy" },
      { title: "Terms of Service", href: "/terms" },
      { title: "Cookie Policy", href: "/cookies" },
      { title: "GDPR & Data Rights", href: "/privacy#gdpr" },
    ],
  },
};
