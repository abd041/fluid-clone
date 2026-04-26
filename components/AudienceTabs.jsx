"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useId, useRef, useState } from "react";
import {
  AUDIENCE_IMAGES,
  AUDIENCE_LINKS,
  AUDIENCE_SHARED_BODY,
} from "@/data/audience";
import styles from "./AudienceTabs.module.css";

const TABS = [
  { id: "development", label: "Development teams", imageKey: "development" },
  { id: "security", label: "Security teams", imageKey: "security" },
];

export default function AudienceTabs() {
  const uid = useId();
  const panelId = `${uid}-panel`;
  const tabIds = {
    development: `${uid}-tab-development`,
    security: `${uid}-tab-security`,
  };

  const [active, setActive] = useState("development");
  const tabRefs = useRef({ development: null, security: null });

  const activeTab = TABS.find((t) => t.id === active) ?? TABS[0];
  const imageSrc = AUDIENCE_IMAGES[activeTab.imageKey];
  const illustrationAlt =
    activeTab.id === "security"
      ? "Diagram highlighting security team workflows with Fluid Attacks"
      : "Diagram highlighting development team workflows with Fluid Attacks";

  const focusTab = useCallback((tabId) => {
    const el = tabRefs.current[tabId];
    if (el) el.focus();
  }, []);

  const activate = useCallback(
    (tabId) => {
      setActive(tabId);
      requestAnimationFrame(() => focusTab(tabId));
    },
    [focusTab],
  );

  const onTabListKeyDown = useCallback(
    (e) => {
      const idx = TABS.findIndex((t) => t.id === active);
      if (idx < 0) return;

      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const delta = e.key === "ArrowRight" ? 1 : -1;
        const next = (idx + delta + TABS.length) % TABS.length;
        activate(TABS[next].id);
        return;
      }

      if (e.key === "Home") {
        e.preventDefault();
        activate(TABS[0].id);
        return;
      }

      if (e.key === "End") {
        e.preventDefault();
        activate(TABS[TABS.length - 1].id);
      }
    },
    [active, activate],
  );

  return (
    <section className={styles.section} aria-labelledby="audience-heading">
      <div className={styles.titleRow}>
        <h2 id="audience-heading" className={styles.heading}>
          Speed, scalability and accuracy for
        </h2>
      </div>

      <div className={styles.panel}>
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Primary audience"
          onKeyDown={onTabListKeyDown}
        >
          {TABS.map((tab) => {
            const isActive = tab.id === active;
            const isLeft = tab.id === "development";
            let tabClass = styles.tab;
            if (isLeft) {
              tabClass += isActive ? ` ${styles.tabActiveLeft}` : ` ${styles.tabInactiveLeft}`;
            } else {
              tabClass += isActive ? ` ${styles.tabActiveRight}` : ` ${styles.tabInactiveRight}`;
            }
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                role="tab"
                id={tabIds[tab.id]}
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                className={tabClass}
                onClick={() => activate(tab.id)}
              >
                {!isActive ? <span className={styles.tabInset} aria-hidden /> : null}
                <span className={styles.tabLabel}>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.body}>
          <div
            id={panelId}
            role="tabpanel"
            aria-labelledby={tabIds[activeTab.id]}
            tabIndex={0}
            className={styles.tabPanel}
          >
            <div className={styles.copy}>
              <p className={styles.lead}>{AUDIENCE_SHARED_BODY}</p>
              <ul className={styles.linkList}>
                {AUDIENCE_LINKS.map((item) => (
                  <li key={item.href}>
                    <a className={styles.bulletLink} href={item.href}>
                      {item.label}
                      <span className={styles.bulletArrow} aria-hidden>
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <Link className={styles.plansCta} href="/plans">
                See plans and pricing
              </Link>
            </div>
            <div className={styles.figure}>
              <Image
                src={imageSrc}
                alt={illustrationAlt}
                width={activeTab.id === "security" ? 3894 : 918}
                height={activeTab.id === "security" ? 842 : 804}
                className={styles.figureImg}
                sizes="(max-width: 809.98px) 256px, (max-width: 1439.98px) 315px, 315px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
