import Image from "next/image";
import Link from "next/link";
import {
  CLUTCH_REVIEWS,
  GARTNER_REVIEWS,
  TESTIMONIALS_INTRO,
} from "@/data/testimonials";
import styles from "./Testimonials.module.css";

function ReviewColumn({ block }) {
  const aria =
    block.id === "gartner"
      ? "Customer reviews sourced from Gartner Peer Insights"
      : "Customer reviews sourced from Clutch";
  return (
    <article className={styles.card} aria-label={aria} aria-labelledby={`${block.id}-heading`}>
      <div className={styles.cardHead}>
        <div className={styles.logoWrap}>
          <Image
            src={block.logoSrc}
            alt=""
            width={block.logoWidth}
            height={block.logoHeight}
            className={styles.logo}
            style={{ objectFit: block.logoFit }}
          />
        </div>
        <div className={styles.ratingBlock} id={`${block.id}-heading`}>
          <p className={styles.ratingLabel}>RATING</p>
          <p className={styles.starRow} aria-hidden>
            <span className={styles.star}>★</span>
          </p>
          <p className={styles.score}>{block.score}</p>
        </div>
      </div>
      <div className={styles.cardBody}>
        <ul className={styles.quoteList}>
          {block.items.map((item, index) => (
            <li key={`${block.id}-${index}`} className={styles.quoteItem}>
              <p className={styles.quote}>&ldquo;{item.quote}&rdquo;</p>
              <div className={styles.meta}>
                <p className={styles.role}>
                  <strong>{item.role}</strong>
                  {" — "}
                  {item.industry}
                </p>
                <p className={styles.starsInline}>
                  <span className={styles.starSm} aria-hidden>
                    ★
                  </span>
                  <span className={styles.starValue}>{item.stars}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className={styles.readAll}>
          <a className={styles.readAllLink} href={block.readAllHref} target="_blank" rel="noopener noreferrer">
            {block.readAllLabel}
          </a>
        </p>
      </div>
    </article>
  );
}

export default function Testimonials() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <div className={styles.intro}>
        <h2 id="testimonials-heading" className={styles.title}>
          {TESTIMONIALS_INTRO.title}
        </h2>
        <p className={styles.lead}>{TESTIMONIALS_INTRO.body}</p>
        <Link className={styles.introCta} href={TESTIMONIALS_INTRO.ctaHref}>
          {TESTIMONIALS_INTRO.ctaLabel}
        </Link>
      </div>
      <div className={styles.columns}>
        <ReviewColumn block={GARTNER_REVIEWS} />
        <ReviewColumn block={CLUTCH_REVIEWS} />
      </div>
    </section>
  );
}
