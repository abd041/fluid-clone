import { getSiteUrl } from "@/lib/siteUrl";

export function organizationJsonLd(): Record<string, unknown> {
  const url = getSiteUrl().toString();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Fluid Attacks",
    url,
    description:
      "Continuous application security testing combining AI, automation, and expert pentesters.",
    sameAs: [
      "https://www.linkedin.com/company/fluidattacks/",
      "https://github.com/fluidattacks",
      "https://twitter.com/fluidattacks",
    ],
  };
}

export function websiteJsonLd(): Record<string, unknown> {
  const base = getSiteUrl().toString();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Fluid Attacks",
    url: base,
    publisher: { "@type": "Organization", name: "Fluid Attacks" },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${base}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function faqJsonLdForPlans(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What does Fluid Attacks provide?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Fluid Attacks combines automated security testing, AI-assisted analysis, and expert pentesting to help organizations find and fix vulnerabilities continuously.",
        },
      },
      {
        "@type": "Question",
        name: "How do I start with Fluid Attacks?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can explore plans and pricing on this site or start a trial from the Fluid Attacks app when available for your organization.",
        },
      },
      {
        "@type": "Question",
        name: "Where can I get technical documentation?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Product documentation is published in the Fluid Attacks help portal linked from the Resources section.",
        },
      },
    ],
  };
}
