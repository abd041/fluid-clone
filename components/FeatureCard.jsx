import { FeatureIcon } from "./FeatureIcons";
import styles from "./Features.module.css";

/**
 * @param {{ title: string; mobileDescription: string; href: string; icon: string }} props
 */
export default function FeatureCard({ title, mobileDescription, href, icon }) {
  return (
    <a className={styles.card} href={href} rel="noopener noreferrer">
      <span className={styles.hoverSlot} aria-hidden>
        <span className={styles.orb} />
      </span>
      <span className={styles.iconWrap}>
        <FeatureIcon name={icon} />
      </span>
      <span className={styles.cardBody}>
        <span className={styles.titleRow}>
          <span className={styles.cardTitle}>{title}</span>
          <span className={styles.chevron} aria-hidden>
            <svg width="16" height="16" viewBox="0 0 320 512" fill="currentColor" aria-hidden>
              <path d="M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z" />
            </svg>
          </span>
        </span>
        <p className={styles.mobileCopy}>{mobileDescription}</p>
      </span>
    </a>
  );
}
