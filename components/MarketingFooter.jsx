import Image from "next/image";
import Link from "next/link";
import FluidAttacksLogo from "@/components/FluidAttacksLogo";
import {
  footerAiSummary,
  footerCertImages,
  footerColumns,
  footerLegal,
  footerSocial,
  footerTagline,
} from "@/data/marketingFooter";
import styles from "./MarketingFooter.module.css";

function SocialIcon({ name }) {
  switch (name) {
    case "youtube":
      return (
        <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden={true} xmlns="http://www.w3.org/2000/svg">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1 31.5 31.5 0 0 0 .5-5.8 31.5 31.5 0 0 0-.5-5.8ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden={true} xmlns="http://www.w3.org/2000/svg">
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.65-1.85 3.4-1.85 3.64 0 4.31 2.4 4.31 5.52v6.22ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden={true} xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.5 1 .5.5.8.9 1 1.5.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-1 1.5-.5.5-.9.8-1.5 1-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.5-1-.5-.5-.8-.9-1-1.5-.2-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 1-1.5.5-.5.9-.8 1.5-1 .4-.2 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1Zm0 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 9a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm7-9.2a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0Z" />
        </svg>
      );
    case "x":
      return (
        <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden={true} xmlns="http://www.w3.org/2000/svg">
          <path d="M13.9 10.5 20.7 2h-1.6l-5.9 7.4L8.3 2H2.5l7.1 10.3L2.5 22h1.6l6.2-7.8L15.7 22h5.8l-7.4-10.7Zm-2.2 2.5-.7-1-5.6-8h2.4l4.5 6.4.7 1 5.9 8.4h-2.4l-4.8-6.8Z" />
        </svg>
      );
    case "github":
      return (
        <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden={true} xmlns="http://www.w3.org/2000/svg">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.25.8-.55v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.35-1.3-1.7-1.3-1.7-1.1-.75.1-.73.1-.73 1.2.08 1.85 1.25 1.85 1.25 1.1 1.85 2.85 1.32 3.55 1 .1-.8.4-1.32.75-1.62-2.55-.3-5.2-1.28-5.2-5.7 0-1.25.45-2.28 1.2-3.08-.12-.3-.52-1.52.1-3.18 0 0 1-.32 3.3 1.18a11.4 11.4 0 0 1 6 0c2.28-1.5 3.28-1.18 3.28-1.18.62 1.66.22 2.88.1 3.18.75.8 1.2 1.83 1.2 3.08 0 5.45-2.68 6.4-5.23 6.7.4.35.78 1.03.78 2.08v3.08c0 .3.2.66.8.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function MarketingFooter() {
  return (
    <footer className={styles.root}>
      <div className={styles.upper}>
        <div className={styles.brandRow}>
          <Link className={styles.brandLogo} href="/" aria-label="Fluid Attacks home">
            <FluidAttacksLogo variant="onDark" />
          </Link>
          <p className={styles.tagline}>{footerTagline}</p>
          <a
            className={styles.aiSummary}
            href={footerAiSummary.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {footerAiSummary.label}
          </a>
        </div>
        <div className={styles.grid}>
          {footerColumns.map((col) => (
            <div key={col.id} className={styles.col}>
              <h3 className={styles.colTitle}>{col.title}</h3>
              <ul className={styles.colList}>
                {col.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a className={styles.colLink} href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label}
                      </a>
                    ) : (
                      <Link className={styles.colLink} href={l.href}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.newsletter}>
          <div className={styles.newsletterText}>
            <h3 className={styles.newsTitle}>Subscribe to our newsletter</h3>
            <p className={styles.newsBody}>
              Stay updated on our upcoming events and latest blog posts, advisories and other engaging resources.
            </p>
          </div>
          <a
            className={styles.newsCta}
            href="https://fluidattacks.com/subscription/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Subscribe
          </a>
        </div>

        <div className={styles.certRow}>
          <a
            className={styles.certLink}
            href="https://www.crest-approved.org/member_companies/fluid-attacks/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src={footerCertImages.crest}
              alt="CREST"
              width={80}
              height={80}
              className={styles.certImg}
            />
          </a>
          <div className={styles.socPair}>
            <Image src={footerCertImages.soc2} alt="" width={80} height={80} className={styles.socBadge} />
            <div className={styles.socLabels}>
              <a className={styles.socLabel} href="https://trust.fluidattacks.tech/" target="_blank" rel="noopener noreferrer">
                SOC 2 Type II
              </a>
              <a
                className={styles.socLabel}
                href="https://trust.fluidattacks.tech/doc/trust?rid=66c7564bebee45d8d6ef6ef5&r=z7hlisd2mk7pvaf70a2ci&download=true"
                target="_blank"
                rel="noopener noreferrer"
              >
                SOC 3
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.lower}>
        <p className={styles.copy}>© {new Date().getFullYear()} Fluid Attacks. We hack your software.</p>
        <ul className={styles.legal}>
          {footerLegal.map((item) => (
            <li key={item.href}>
              {item.external ? (
                <a className={styles.legalLink} href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              ) : (
                <Link className={styles.legalLink} href={item.href}>
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <ul className={styles.social}>
          {footerSocial.map((s) => (
            <li key={s.href}>
              <a className={styles.socialLink} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                <SocialIcon name={s.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
