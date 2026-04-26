import Image from "next/image";
import Link from "next/link";
import { homepageAssets } from "@/lib/homepageAssets";
import styles from "./TrialBanner.module.css";

export default function TrialBanner() {
  return (
    <section className={styles.outer} aria-labelledby="trial-heading">
      <div className={styles.card}>
        <div className={styles.bgWrap} aria-hidden>
          <Image
            src={homepageAssets.trialBg}
            alt=""
            fill
            className={styles.bgImg}
            sizes="(max-width: 809.98px) 100vw, min(1180px, 100vw - 160px)"
            priority={false}
          />
        </div>
        <div className={styles.row}>
          <div className={styles.copy}>
            <h3 id="trial-heading" className={styles.title}>
              Start your 21-day free trial
            </h3>
            <p className={styles.subtitle}>
              Discover the benefits of our Continuous Hacking solution, which organizations of all sizes are already enjoying.
            </p>
            <div className={styles.actions}>
              <a
                className={styles.primary}
                href="https://app.fluidattacks.com/SignUp"
                target="_blank"
                rel="noopener noreferrer"
              >
                Try for free
              </a>
              <Link className={styles.outline} href="/contact-us">
                Contact sales
              </Link>
            </div>
          </div>
          <div className={styles.shotWide}>
            <Image
              src={homepageAssets.trialScreenshotWide}
              alt="Fluid Attacks platform"
              width={1182}
              height={656}
              className={styles.shotImg}
              sizes="(min-width: 1440px) min(50vw - 96px, 591px), (min-width: 810px) min(100vw - 160px, 591px), 100vw"
            />
          </div>
          <div className={styles.shotTall}>
            <Image
              src={homepageAssets.trialScreenshotTall}
              alt="Fluid Attacks platform"
              width={640}
              height={1204}
              className={styles.shotImg}
              sizes="(max-width: 809.98px) calc(100vw - 40px), (max-width: 1279.98px) min(100vw - 160px, 400px), 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
