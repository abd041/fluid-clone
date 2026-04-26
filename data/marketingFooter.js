import { homepageAssets } from "@/lib/homepageAssets";

/** Marketing footer link columns — https://fluidattacks.com/ */

export const footerAiSummary = {
  label: "Get an AI summary of Fluid Attacks",
  href: "https://fluidattacks.com/",
  external: true,
};

export const footerTagline =
  "Fluid Attacks' solutions enable organizations to identify, prioritize, and remediate vulnerabilities in their software throughout the SDLC. Supported by AI, automated tools, and pentesters, Fluid Attacks accelerates companies' risk exposure mitigation and strengthens their cybersecurity posture.";

export const footerColumns = [
  {
    id: "products",
    title: "Products",
    links: [
      { label: "Platform", href: "/platform" },
      { label: "SAST", href: "/products/sast" },
      { label: "AI SAST", href: "/products/ai-sast" },
      { label: "SCA", href: "/products/sca" },
      { label: "DAST", href: "/products/dast" },
      { label: "MAST", href: "/products/mast" },
      { label: "CSPM", href: "/products/cspm" },
      { label: "PTaaS", href: "/products/ptaas" },
      { label: "Secure code review", href: "/products/secure-code-review" },
      { label: "Reverse engineering", href: "/products/reverse-engineering" },
      { label: "AI products", href: "/ai-products" },
      { label: "Integrations", href: "/integrations" },
    ],
  },
  {
    id: "solutions",
    title: "Solutions",
    links: [
      { label: "Continuous Hacking", href: "/continuous-hacking" },
      { label: "AppSec", href: "/solutions/application-security" },
      { label: "ACSA", href: "/solutions/ai-code-security-assistance" },
      { label: "ASPM", href: "/solutions/application-security-posture-management" },
      { label: "AI security", href: "/solutions/ai-security" },
      { label: "Cloud security", href: "/solutions/cloud-security" },
      { label: "RBVM", href: "/solutions/risk-based-vulnerability-management" },
      { label: "SSCS", href: "/solutions/software-supply-chain-security" },
      { label: "Compliance", href: "/solutions/compliance" },
      { label: "DevSecOps", href: "/" },
    ],
  },
  {
    id: "targets",
    title: "Targets",
    links: [
      { label: "Web applications", href: "/targets/web-applications" },
      { label: "Mobile applications", href: "/targets/mobile-applications" },
      { label: "APIs and microservices", href: "/targets/apis-and-microservices" },
      { label: "Containers", href: "/targets/containers" },
      { label: "Infrastructure as code", href: "/targets/infrastructure-as-code" },
      { label: "Cloud infrastructure", href: "/targets/cloud-infrastructure" },
      { label: "LLM apps and GenAI", href: "/targets/llm-applications-and-genai" },
    ],
  },
  {
    id: "company",
    title: "Company",
    links: [
      { label: "About us", href: "/about-us" },
      { label: "Customers", href: "/customers" },
      { label: "Certifications", href: "/certifications" },
      { label: "Partners", href: "/partners" },
      { label: "Careers", href: "/careers" },
      { label: "Trust center", href: "https://trust.fluidattacks.tech/", external: true },
    ],
  },
  {
    id: "resources",
    title: "Resources",
    links: [
      { label: "Advisories", href: "/advisories" },
      { label: "Blog", href: "/blog" },
      { label: "Success stories", href: "/success-stories" },
      { label: "Downloadables", href: "/reports" },
      { label: "Cybersecurity essentials", href: "/cybersecurity-essentials" },
      { label: "Events", href: "/events" },
      { label: "Documentation", href: "https://help.fluidattacks.com/portal/en/home", external: true },
      { label: "Courses on our platform", href: "https://training.fluidattacks.tech/collections", external: true },
      { label: "Tool benchmark", href: "/benchmarking-top-appsec-tools-and-pentesting/" },
    ],
  },
];

export const footerLegal = [
  { label: "Terms of use", href: "/terms-of-use" },
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "System status", href: "https://status.fluidattacks.com/", external: true },
  { label: "Cookie policy", href: "/cookie-policy" },
];

export const footerSocial = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Fluidattacks",
    icon: "youtube",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/fluidattacks/",
    icon: "linkedin",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/fluidattacks/",
    icon: "instagram",
  },
  {
    label: "X",
    href: "https://twitter.com/fluidattacks",
    icon: "x",
  },
  {
    label: "GitHub",
    href: "https://github.com/fluidattacks",
    icon: "github",
  },
];

export const footerCertImages = {
  crest: homepageAssets.certCrest,
  soc2: homepageAssets.certSoc2,
};
