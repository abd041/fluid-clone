/**
 * All internal marketing paths pre-rendered under `app/[...slug]/page.tsx`.
 * `dynamicParams = false` → unknown paths 404 (no accidental catch-all SEO spam).
 * Keep in sync with `data/siteHeader.js`, `data/marketingFooter.js`, and in-app Links.
 */
export const INTERNAL_MARKETING_PATHS: readonly string[] = [
  "about-us",
  "advisories",
  "ai-products",
  "benchmarking-top-appsec-tools-and-pentesting",
  "blog",
  "careers",
  "certifications",
  "company",
  "contact-us",
  "continuous-hacking",
  "cookie-policy",
  "customers",
  "cybersecurity-essentials",
  "events",
  "integrations",
  "log-in",
  "partners",
  "plans",
  "platform",
  "privacy-policy",
  "reports",
  "resources",
  "search",
  "solutions",
  "success-stories",
  "terms-of-use",
  "products/ai-sast",
  "products/cspm",
  "products/dast",
  "products/mast",
  "products/ptaas",
  "products/reverse-engineering",
  "products/sast",
  "products/sca",
  "products/secure-code-review",
  "solutions/ai-code-security-assistance",
  "solutions/ai-security",
  "solutions/application-security",
  "solutions/application-security-posture-management",
  "solutions/cloud-security",
  "solutions/compliance",
  "solutions/risk-based-vulnerability-management",
  "solutions/software-supply-chain-security",
  "targets/apis-and-microservices",
  "targets/cloud-infrastructure",
  "targets/containers",
  "targets/infrastructure-as-code",
  "targets/llm-applications-and-genai",
  "targets/mobile-applications",
  "targets/web-applications",
] as const;

export function pathToSegments(path: string): string[] {
  return path.split("/").filter(Boolean);
}

export function segmentsToPathname(segments: string[]): string {
  return `/${segments.join("/")}`;
}

/** Human-readable H1 fragment from URL segments. */
export function titleFromSegments(segments: string[]): string {
  if (segments.length === 0) return "Fluid Attacks";
  const last = segments[segments.length - 1] ?? "";
  const map: Record<string, string> = {
    plans: "Plans and pricing",
    resources: "Resources",
    advisories: "Security advisories",
    company: "Company",
    "contact-us": "Contact sales",
    platform: "Platform",
    "continuous-hacking": "Continuous Hacking",
    "about-us": "About us",
    customers: "Customers",
    certifications: "Certifications",
    partners: "Partners",
    careers: "Careers",
    blog: "Blog",
    "success-stories": "Success stories",
    reports: "Reports and downloadables",
    "cybersecurity-essentials": "Cybersecurity essentials",
    events: "Events",
    integrations: "Integrations",
    "ai-products": "AI products",
    search: "Search",
    solutions: "Solutions",
    "log-in": "Log in",
    "terms-of-use": "Terms of use",
    "privacy-policy": "Privacy policy",
    "cookie-policy": "Cookie policy",
    sast: "SAST",
    "ai-sast": "AI SAST",
    sca: "SCA",
    dast: "DAST",
    mast: "MAST",
    cspm: "CSPM",
    ptaas: "PTaaS",
    "secure-code-review": "Secure code review",
    "reverse-engineering": "Reverse engineering",
    "application-security": "Application security",
    "ai-code-security-assistance": "AI code security assistance",
    "application-security-posture-management":
      "Application security posture management",
    "ai-security": "AI security",
    "cloud-security": "Cloud security",
    "risk-based-vulnerability-management":
      "Risk-based vulnerability management",
    "software-supply-chain-security": "Software supply chain security",
    compliance: "Compliance",
    "web-applications": "Web applications",
    "mobile-applications": "Mobile applications",
    "apis-and-microservices": "APIs and microservices",
    containers: "Containers",
    "infrastructure-as-code": "Infrastructure as code",
    "cloud-infrastructure": "Cloud infrastructure",
    "llm-applications-and-genai": "LLM applications and GenAI",
    "benchmarking-top-appsec-tools-and-pentesting":
      "Benchmarking top AppSec tools and pentesting",
  };
  if (map[last]) return map[last];
  const spaced = last.replace(/-/g, " ");
  return spaced.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function descriptionFromSegments(segments: string[]): string {
  const title = titleFromSegments(segments);
  return `${title} — Fluid Attacks helps teams prevent, detect, and fix vulnerabilities continuously with AI, automation, and expert pentesting.`;
}
