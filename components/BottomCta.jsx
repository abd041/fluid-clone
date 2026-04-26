import Image from "next/image";
import Link from "next/link";
import { homepageAssets } from "@/lib/homepageAssets";
import styles from "./BottomCta.module.css";

export default function BottomCta() {
  return (
    <section className={styles.section} aria-labelledby="bottom-cta-heading">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 id="bottom-cta-heading" className={styles.title}>
            When will your company start to guarantee secure software development?
          </h2>
          <p className={styles.lead}>
            Know about our plans and begin protecting your products, data, and users with the help of the Fluid Attacks team.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primary} href="/contact-us">
              Contact sales
            </Link>
            <p className={styles.linkRow}>
              <Link className={styles.textLink} href="/plans">
                See plans and pricing
              </Link>
            </p>
          </div>
        </div>
        <div className={styles.badges} aria-label="Certifications">
          <a
            className={styles.badge}
            href="https://www.crest-approved.org/member_companies/fluid-attacks/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image src={homepageAssets.certCrest} alt="CREST" width={80} height={80} className={styles.badgeImg} />
          </a>
          <div className={styles.socBlock}>
            <Image src={homepageAssets.certSoc2} alt="" width={80} height={80} className={styles.socImg} />
            <div className={styles.socText}>
              <a className={styles.socLink} href="https://trust.fluidattacks.tech/" target="_blank" rel="noopener noreferrer">
                SOC 2 Type II
              </a>
              <a
                className={styles.socLink}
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
    </section>
  );
}
