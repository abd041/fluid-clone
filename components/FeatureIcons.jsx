/**
 * Inline SVGs (24×24) replacing Font Awesome 7 Pro glyphs — same 319° brand gradient as live site.
 */
const G = "url(#fluid-feature-icon-gradient)";

export function FeatureIcon({ name }) {
  switch (name) {
    case "platform":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"
            fill={G}
          />
        </svg>
      );
    case "testing":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 2 4 5v7c0 5 3.5 9.5 8 11c4.5-1.5 8-6 8-11V5l-8-3Zm-1 7.5h2v4.5h-2V9.5Zm0 5.5h2v2h-2v-2Z"
            fill={G}
          />
        </svg>
      );
    case "genai":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 2 14.2 8.8H21l-5.5 4 2.1 6.7L12 15.8 6.4 19.5l2.1-6.7L3 8.8h6.8L12 2Z"
            fill={G}
          />
        </svg>
      );
    case "integrations":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M8 2h8v4H8V2Zm0 16h8v4H8v-4ZM2 8h4v8H2V8Zm16 0h4v8h-4V8Z"
            fill={G}
          />
        </svg>
      );
    case "risk":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 18V6h4v12H4zm6 0V10h4v8h-4zm6 0v-4h4v4h-4Z" fill={G} />
        </svg>
      );
    case "accuracy":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 3c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8Zm-1 12-3-3 1.4-1.4L11 12.2l4.6-4.6L17 9l-6 6Z"
            fill={G}
          />
        </svg>
      );
    default:
      return null;
  }
}

export function FeatureIconDefs() {
  return (
    <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden>
      <defs>
        <linearGradient
          id="fluid-feature-icon-gradient"
          x1="100%"
          y1="100%"
          x2="0%"
          y2="0%"
        >
          <stop offset="0%" stopColor="#9a0915" />
          <stop offset="100%" stopColor="#f32637" />
        </linearGradient>
      </defs>
    </svg>
  );
}
