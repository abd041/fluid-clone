"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  framerHeroButtonsAnimate,
  framerHeroButtonsInitial,
  framerHeroButtonsTransition,
  framerHeroSubtitleInitial,
  framerHeroSubtitleTransition,
  framerHeroTitleAnimate,
  framerHeroTitleInitial,
  framerHeroTitleTransition,
} from "@/lib/fluidSiteMotion";
import { homepageAssets } from "@/lib/homepageAssets";
import styles from "./Hero.module.css";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const instant = { duration: 0 };

  return (
    <section className={styles.shell} aria-label="Hero">
      <div className={styles.banner}>
        <div className={styles.inner}>
          <div className={styles.copy}>
            <motion.h1
              className={styles.title}
              initial={reduceMotion ? false : framerHeroTitleInitial}
              animate={framerHeroTitleAnimate}
              transition={reduceMotion ? instant : framerHeroTitleTransition}
            >
              Agents build
              <br />
              You lead
              <br />
              We secure
            </motion.h1>
            <motion.p
              className={styles.subtitle}
              initial={reduceMotion ? false : framerHeroSubtitleInitial}
              animate={framerHeroTitleAnimate}
              transition={reduceMotion ? instant : framerHeroSubtitleTransition}
            >
              Prevent, detect, manage, and fix vulnerabilities continuously.
            </motion.p>
            <motion.div
              className={styles.actions}
              initial={reduceMotion ? false : framerHeroButtonsInitial}
              animate={framerHeroButtonsAnimate}
              transition={reduceMotion ? instant : framerHeroButtonsTransition}
            >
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
            </motion.div>
          </div>
          {/* GitLab / Jira / VS Code / IntelliJ labels and connectors are authored inside the official Framer hero asset (same URL as fluidattacks.com). */}
          <div className={styles.figure}>
            <div className={styles.figureInner}>
              <Image
                src={homepageAssets.heroMain}
                alt="Fluid Attacks integrations across GitLab, Jira, VS Code, and IntelliJ in a single hero illustration"
                width={1322}
                height={1080}
                className={styles.image}
                sizes="(min-width: 1440px) 639px, (min-width: 810px) and (max-width: 1279.98px) 639px, (min-width: 1280px) and (max-width: 1439.98px) 483px, (max-width: 809.98px) calc(100vw - 56px)"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
