import Image from "next/image";
import { LOGO_MARQUEE_ITEMS } from "@/data/logoMarquee";
import styles from "./LogoMarquee.module.css";

const logoMarqueeUnoptimized = process.env.NODE_ENV === "development";

export default function LogoMarquee() {
  const doubled = [...LOGO_MARQUEE_ITEMS, ...LOGO_MARQUEE_ITEMS];

  return (
    <section className={styles.shell} aria-label="Companies that trust Fluid Attacks">
      <div className={styles.viewport}>
        <ul className={styles.track} aria-hidden="true">
          {doubled.map((item, i) => (
            <li key={`${item.src}-${i}`} className={styles.cell}>
              <Image
                className={styles.img}
                src={item.src}
                alt=""
                width={140}
                height={80}
                sizes="140px"
                style={{ objectFit: item.fit }}
                unoptimized={logoMarqueeUnoptimized}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
