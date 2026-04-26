import type { Metadata } from "next";
import MarketingPlaceholder from "@/components/MarketingPlaceholder";
import { faqJsonLdForPlans } from "@/lib/jsonLd";
import {
  descriptionFromSegments,
  INTERNAL_MARKETING_PATHS,
  pathToSegments,
  segmentsToPathname,
  titleFromSegments,
} from "@/lib/siteRoutes";
import { getSiteUrl } from "@/lib/siteUrl";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

export const dynamicParams = false;

export function generateStaticParams(): { slug: string[] }[] {
  return INTERNAL_MARKETING_PATHS.map((path) => ({
    slug: pathToSegments(path),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const title = titleFromSegments(slug);
  const description = descriptionFromSegments(slug);
  const pathname = segmentsToPathname(slug);
  const canonical = new URL(pathname, getSiteUrl()).toString();
  const fullTitle = `${title} | Fluid Attacks`;

  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: "Fluid Attacks",
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export default async function MarketingCatchAllPage({ params }: PageProps) {
  const { slug } = await params;
  const isPlans = slug.length === 1 && slug[0] === "plans";

  return (
    <>
      {isPlans ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLdForPlans()),
          }}
        />
      ) : null}
      <MarketingPlaceholder segments={slug} />
    </>
  );
}
