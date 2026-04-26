import type { Metadata } from "next";
import AudienceTabs from "@/components/AudienceTabs";
import BottomCta from "@/components/BottomCta";
import DynamicFeatures from "@/components/DynamicFeatures";
import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import MarketingFooter from "@/components/MarketingFooter";
import Testimonials from "@/components/Testimonials";
import TrialBanner from "@/components/TrialBanner";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <main id="main-content">
        <Hero />
        <LogoMarquee />
        <DynamicFeatures />
        <AudienceTabs />
        <TrialBanner />
        <Testimonials />
        <BottomCta />
      </main>
      <MarketingFooter />
    </>
  );
}
