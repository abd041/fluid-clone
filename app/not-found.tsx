import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main-content"
      style={{
        maxWidth: "40rem",
        margin: "0 auto",
        padding: "4rem 1.25rem",
        fontFamily: "var(--font-family-body, system-ui, sans-serif)",
      }}
    >
      <h1
        style={{
          fontFamily: "var(--font-family-display, system-ui, sans-serif)",
          fontSize: "2rem",
          marginBottom: "0.75rem",
        }}
      >
        Page not found
      </h1>
      <p style={{ color: "var(--color-text-secondary, #475467)", marginBottom: "1.5rem" }}>
        The page you requested is not part of this deployment or the URL may be
        incorrect.
      </p>
      <Link
        href="/"
        style={{
          display: "inline-flex",
          padding: "12px 20px",
          borderRadius: "8px",
          background: "var(--color-accent, #bf0b1a)",
          color: "#fff",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        Back to homepage
      </Link>
    </main>
  );
}
