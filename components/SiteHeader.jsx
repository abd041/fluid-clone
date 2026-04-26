"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useState } from "react";
import { headerPrimaryLinks } from "@/data/siteHeader";
import FluidAttacksLogo from "@/components/FluidAttacksLogo";
import styles from "@/components/SiteHeader.module.css";

/** Same glyph as `public/images/homepage/7RDN6dxiziTPuWvbQ381G6cq0E.svg` (avoids dev image pipeline). */
function SearchGlyph({ className }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M384 208a176 176 0 1 0-352 0 176 176 0 1 0 352 0zm-40.7 158c-36.3 31.2-83.6 50-135.3 50C93.1 416 0 322.9 0 208S93.1 0 208 0s208 93.1 208 208c0 51.7-18.8 99-50 135.3l141.3 141.4c6.2 6.2 6.2 16.4 0 22.6s-16.4 6.2-22.6 0L343.3 366z"
      />
    </svg>
  );
}

function GlobeIcon({ className }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M8 14.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M1.5 8h13M8 1.5c2 2.2 2 12.8 0 15M8 1.5C6 3.7 6 12.3 8 14.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PrimaryLinkList({ listClassName, linkClassName, onItemClick }) {
  return (
    <ul className={listClassName}>
      {headerPrimaryLinks.map(({ label, href }) => (
        <li key={label}>
          <Link className={linkClassName} href={href} onClick={onItemClick}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerId = useId();

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const onChange = () => {
      if (mq.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className={styles.root}>
      <div className={styles.shell}>
        <div className={styles.card}>
          <div className={styles.row}>
            <div className={styles.leftCluster}>
              <Link
                className={styles.logoLink}
                href="/"
                aria-label="Fluid Attacks home"
              >
                <FluidAttacksLogo />
              </Link>
              <nav className={styles.desktopNav} aria-label="Site sections">
                <PrimaryLinkList
                  listClassName={styles.desktopList}
                  linkClassName={styles.textLink}
                />
              </nav>
            </div>

            <div className={styles.rightCluster}>
              <div className={styles.actionBar}>
                <Link
                  className={styles.locale}
                  href="/"
                  aria-label="English (site language)"
                >
                  <GlobeIcon className={styles.localeIcon} />
                  <span className={styles.localeText}>EN</span>
                </Link>

                <Link className={styles.searchBtn} href="/search" aria-label="Search">
                  <SearchGlyph />
                </Link>

                <Link className={styles.textLink} href="/contact-us">
                  Contact sales
                </Link>
                <a
                  className={styles.textLink}
                  href="https://app.fluidattacks.com/"
                  rel="noopener noreferrer"
                >
                  Log in
                </a>
                <a
                  className={styles.tryCta}
                  href="https://app.fluidattacks.com/SignUp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Try for free
                </a>
              </div>

              <button
                type="button"
                className={styles.menuBtn}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls={drawerId}
                onClick={() => setMenuOpen((o) => !o)}
              >
                <span className={styles.menuBarTop} />
                <span className={styles.menuBarBottom} />
              </button>
            </div>
          </div>

          <nav
            id={drawerId}
            className={`${styles.mobileDrawer} ${menuOpen ? styles.mobileDrawerOpen : ""}`}
            aria-label="Site sections"
            inert={!menuOpen}
          >
            <PrimaryLinkList
              listClassName={styles.mobileList}
              linkClassName={styles.textLink}
              onItemClick={closeMenu}
            />
          </nav>
        </div>
      </div>
    </header>
  );
}
