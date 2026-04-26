import Link from "next/link";
import { segmentsToPathname, titleFromSegments } from "@/lib/siteRoutes";
import styles from "./MarketingPlaceholder.module.css";

const APP_ORIGIN = "https://app.fluidattacks.com";

/**
 * @param {{ segments: string[] }} props
 */
export default function MarketingPlaceholder({ segments }) {
  const pathKey = segments.join("/");
  const title = titleFromSegments(segments);
  const isLogIn = pathKey === "log-in";
  const isSearch = pathKey === "search";

  return (
    <div className={styles.shell}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden> · </span>
        <span>{title}</span>
      </nav>
      <h1 className={styles.title}>{title}</h1>
      {isLogIn ? (
        <p className={styles.lead}>
          Access your Fluid Attacks workspace with your organization credentials.
        </p>
      ) : isSearch ? (
        <p className={styles.lead}>
          Use the help portal and in-product search for full documentation and
          platform search. This page is a lightweight entry point for the site
          shell.
        </p>
      ) : (
        <p className={styles.lead}>
          This section mirrors the information architecture of fluidattacks.com.
          Full editorial content can be integrated here without changing routes or
          navigation.
        </p>
      )}
      <div className={styles.actions}>
        <Link className={styles.primary} href="/">
          Back to homepage
        </Link>
        {isLogIn ? (
          <a className={styles.outline} href={`${APP_ORIGIN}/`}>
            Open Fluid Attacks app
          </a>
        ) : isSearch ? (
          <a
            className={styles.outline}
            href="https://help.fluidattacks.com/portal/en/home"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open help portal
          </a>
        ) : (
          <Link className={styles.outline} href="/contact-us">
            Contact sales
          </Link>
        )}
      </div>
      <p className={styles.note}>
        {`This URL is part of the production route map (${segmentsToPathname(segments)}). Replace this placeholder with CMS content, MDX, or fetched copy when ready — navigation, tokens, and metadata are wired for launch.`}
      </p>
    </div>
  );
}
