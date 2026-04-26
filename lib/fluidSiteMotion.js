/**
 * Motion tokens from fluidattacks.com homepage Framer export
 * (bundle route `augiA20Il`; variable names preserved in comments).
 *
 * Do not edit without re-measuring from the live Framer bundle.
 */

/** `_i` — shared spring for appear-on-mount and appear-on-in-view (bounce 0, delay 0.6s, duration 1s). */
export const framerSpringAppearI = {
  type: "spring",
  bounce: 0,
  delay: 0.6,
  duration: 1,
};

/** `gi` — hero title initial (appear `vi`, trigger onMount). */
export const framerHeroTitleInitial = {
  opacity: 0.001,
  y: 20,
};

/** Opacity / Y settle state for hero text and benefits heading. */
export const framerHeroTitleAnimate = {
  opacity: 1,
  y: 0,
};

/** `yi` — hero subtitle + benefits heading initial (appear `bi` / `Ci`). */
export const framerHeroSubtitleInitial = {
  opacity: 0.001,
  y: 10,
};

/** `vi` — title: startDelay 0, transition `_i`. */
export const framerHeroTitleTransition = { ...framerSpringAppearI };

/**
 * `bi` — subtitle: appear startDelay 0.3 + transition `_i`.delay 0.6
 * (Framer appear merges startDelay with transition delay).
 */
export const framerHeroSubtitleTransition = {
  ...framerSpringAppearI,
  delay: 0.3 + 0.6,
};

/** `Si` / `xi` — hero CTA row (`data-framer-appear-id="czzghm"`, optimized appear). */
export const framerHeroButtonsInitial = {
  opacity: 0.001,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  x: 0,
  y: 0,
};

export const framerHeroButtonsAnimate = {
  opacity: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  x: 0,
  y: 0,
};

/** `xi.transition` */
export const framerHeroButtonsTransition = {
  type: "spring",
  damping: 60,
  delay: 0.5,
  mass: 1,
  stiffness: 200,
};

/**
 * `Ci` — benefits H2: trigger onInView, repeat false, startDelay 0.3, threshold 0, transition `_i`.
 */
export const framerBenefitsHeadingViewport = {
  once: true,
  amount: 0,
};

export const framerBenefitsHeadingTransition = {
  ...framerSpringAppearI,
  delay: 0.3 + 0.6,
};
