/**
 * Local static copies of homepage images (same Framer CDN files as fluidattacks.com).
 * Regenerate binaries: `node scripts/download-homepage-images.mjs`
 */
const B = "/images/homepage";

export const homepageAssets = {
  heroMain: `${B}/bnoIpETJgceD5PLxqo3lUryPgo.webp`,
  trialBg: `${B}/N9mxLH1FAVmTFaMrJ2yHe6wYYw.png`,
  trialScreenshotWide: `${B}/bfm3k7r0x33StY7KTxUp10haUls.png`,
  trialScreenshotTall: `${B}/5MBT19SBwxSK98FQJ9YY74kHM.png`,
  certCrest: `${B}/eOZ8LKWZ32uJHmLirjY5IzIoQ8.png`,
  certSoc2: `${B}/bzMBwWAYk4mwqhhtPfuukFFdIE.png`,
  gartnerLogo: `${B}/fFApg00lyviL4TsWrrlXaVQGDQ.png`,
  clutchLogo: `${B}/dkP8PUWRH4PQk6BOLDpFdG6fzo.png`,
  audienceDevelopment: `${B}/IRB95cnv1jCk5tx8JMMiQ.png`,
  audienceSecurity: `${B}/Hm3XiqIsbZAvDR2N3ul8PKlUXi8.png`,
  searchIcon: `${B}/7RDN6dxiziTPuWvbQ381G6cq0E.svg`,
};

/** Logo strip — order and `fit` match previous `data/logoMarquee.js` */
export const homepageLogoMarqueeItems = [
  { src: `${B}/nEiY2EyPIHA4ohVsT5RIFO4csk0.png`, fit: "contain" },
  { src: `${B}/BV4nu5qqhPvfQKKk8DqhqlY5kg.png`, fit: "cover" },
  { src: `${B}/Slo2N8lQLghONRIpkGjhGDZ2bQ.png`, fit: "contain" },
  { src: `${B}/uaJki0PswHXNFEPUskVemy40uDU.png`, fit: "cover" },
  { src: `${B}/mpim47v8qCGxNlVJEcMedUQ8yuU.png`, fit: "contain" },
  { src: `${B}/jCgFXmUBStRiQHJ0wzxQGY83yOA.png`, fit: "cover" },
  { src: `${B}/HtTcYUcFL3dNUWA5Gx8mT5e9k9E.png`, fit: "contain" },
  { src: `${B}/cNgQePHriFMFaTFi3u4fXDLY.png`, fit: "contain" },
  { src: `${B}/rH2lLVS5Lk5mxqkXMI0jz1kEk.png`, fit: "cover" },
  { src: `${B}/yo1IPXscXJaClUcJsVweLR7SSE.png`, fit: "cover" },
  { src: `${B}/zHOQ4UFNBZZxdWeAnYNAUHIjpis.png`, fit: "contain" },
  { src: `${B}/UP5dTWiz7dXoVMLOSvx2rBTInC0.png`, fit: "cover" },
  { src: `${B}/5KVQSTNSPge8eUsQfyqf3d9Gw.png`, fit: "cover" },
  { src: `${B}/j6fpCa05kV8Y7dabqdlRLL4uVgk.png`, fit: "contain" },
  { src: `${B}/f2xzkBumJ8jRgMo1Rm9az09REbc.png`, fit: "contain" },
];
