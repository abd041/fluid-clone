import { homepageAssets } from "@/lib/homepageAssets";

/** Audience tabs — copy and assets from https://fluidattacks.com/ */

export const AUDIENCE_SHARED_BODY =
  "We seek to tailor our solution to the languages, tools, and environments used by your developers, inform them of attack surfaces from the beginning, and help and encourage them to remediate vulnerabilities as soon as possible.";

export const AUDIENCE_IMAGES = {
  development: homepageAssets.audienceDevelopment,
  security: homepageAssets.audienceSecurity,
};

export const AUDIENCE_LINKS = [
  {
    label: "Autofix and Custom Fix with GenAI",
    href: "https://help.fluidattacks.com/portal/en/kb/find-security-vulnerabilities/fix-code-with-gen-ai",
  },
  {
    label: "IDE and bug-tracking system integrations",
    href: "https://help.fluidattacks.com/portal/en/kb/integrate-with-fluid-attacks",
  },
  {
    label: "Software bill of materials (SBOM)",
    href: "https://help.fluidattacks.com/portal/en/kb/articles/see-the-target-of-evaluation-status-and-sbom",
  },
  {
    label: "CI Gate to break the build",
    href: "https://help.fluidattacks.com/portal/en/kb/get-a-quick-start/verify-that-your-code-is-fixed",
  },
  {
    label: "DevSecOps",
    href: "https://help.fluidattacks.com/portal/en/kb/articles/prevent-the-deployment-of-builds-with-vulnerabilities",
  },
];
