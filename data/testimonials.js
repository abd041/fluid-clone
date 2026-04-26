import { homepageAssets } from "@/lib/homepageAssets";

/** Review excerpts — https://fluidattacks.com/ */

export const TESTIMONIALS_INTRO = {
  title: "Our clients choose security beyond automation",
  body: "They trust our platform, AppSec tools, AI, and pentesters to continuously improve their security posture.",
  ctaLabel: "Explore their experiences",
  ctaHref: "/success-stories#reviews",
};

export const GARTNER_REVIEWS = {
  id: "gartner",
  brand: "gartner",
  logoSrc: homepageAssets.gartnerLogo,
  logoWidth: 160,
  logoHeight: 56,
  logoFit: "cover",
  score: "4.8",
  readAllHref: "https://www.gartner.com/reviews/market/application-security-testing/vendor/fluid-attacks/product/fluid-attacks-continuous-hacking",
  readAllLabel: "Read all reviews",
  items: [
    {
      quote:
        "Their combination of automated tools and manual testing ensures that no vulnerabilities are overlooked, even in complex systems.",
      role: "Security Architect",
      industry: "Banking",
      stars: "5.0",
    },
    {
      quote:
        "Combines the best of manual and automated review tools to cover the security of your application.",
      role: "Vulnerability Manager Specialist",
      industry: "Transportation",
      stars: "5.0",
    },
    {
      quote:
        "The administration is very easy and shows in simple way all the security vectors to be attacked.",
      role: "Chief information officer",
      industry: "Banking",
      stars: "4.0",
    },
    {
      quote:
        "Their focus on continuos security testing aligns well with agile and DevOps practices, helping us maintain a strong security posture throughout the SDLC.",
      role: "CISO",
      industry: "Banking",
      stars: "5.0",
    },
  ],
};

export const CLUTCH_REVIEWS = {
  id: "clutch",
  brand: "clutch",
  logoSrc: homepageAssets.clutchLogo,
  logoWidth: 160,
  logoHeight: 46,
  logoFit: "contain",
  score: "4.9",
  readAllHref: "https://clutch.co/profile/fluid-attacks#reviews",
  readAllLabel: "Read all reviews",
  items: [
    {
      quote: "Responses are always precise.",
      role: "DevSecOps Leader",
      industry: "Consumer products & services",
      stars: "5.0",
    },
    {
      quote:
        "They try to understand their client's business in order to improve their value proposition.",
      role: "CEO, Libera Supply Chain Finance",
      industry: "Financial services",
      stars: "5.0",
    },
    {
      quote: "They've even joined us in meetings with senior management.",
      role: "CISO, Regional Airline",
      industry: "Other industries",
      stars: "5.0",
    },
    {
      quote: "In general, the quality of their work was great.",
      role: "Operations & Infrastructure Manager, Global HR Staffing Firm",
      industry: "Business services",
      stars: "5.0",
    },
  ],
};
