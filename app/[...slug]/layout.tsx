import type { ReactNode } from "react";
import MarketingFooter from "@/components/MarketingFooter";

export default function MarketingSegmentLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <main id="main-content">{children}</main>
      <MarketingFooter />
    </>
  );
}
