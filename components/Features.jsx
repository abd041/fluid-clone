"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { FEATURES, FEATURES_INTRO_LINK } from "@/data/features";
import {
  framerBenefitsHeadingTransition,
  framerBenefitsHeadingViewport,
  framerHeroTitleAnimate,
  framerHeroSubtitleInitial,
} from "@/lib/fluidSiteMotion";
import FeatureCard from "./FeatureCard";
import { FeatureIconDefs } from "./FeatureIcons";
import styles from "./Features.module.css";

export default function Features() {
  const reduceMotion = useReducedMotion();
  const instant = { duration: 0 };

  return (
    <section className={styles.section} aria-labelledby="features-heading">
      <FeatureIconDefs />
      <div className={styles.intro}>
        <div className={styles.headBlock}>
          <motion.h2
            id="features-heading"
            className={styles.heading}
            initial={reduceMotion ? false : framerHeroSubtitleInitial}
            whileInView={framerHeroTitleAnimate}
            viewport={framerBenefitsHeadingViewport}
            transition={reduceMotion ? instant : framerBenefitsHeadingTransition}
          >
            <span className={styles.headingMuted}>We integrate our </span>
            <span className={styles.headingAccent}>AI</span>
            <span className={styles.headingMuted}>,</span>
            <span className={styles.headingAccent}> automated tools</span>
            <span className={styles.headingMuted}>, and</span>
            <span className={styles.headingAccent}> pentesters </span>
            <span className={styles.headingMuted}>to help you improve your security posture</span>
          </motion.h2>
        </div>
        <p className={styles.introLinkWrap}>
          <Link className={styles.introLink} href={FEATURES_INTRO_LINK.href}>
            {FEATURES_INTRO_LINK.label}
          </Link>
        </p>
      </div>
      <div className={styles.grid}>
        {FEATURES.map((item) => (
          <FeatureCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
}
