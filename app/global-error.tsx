"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        <main style={{ padding: "3rem 1.25rem", maxWidth: "36rem", margin: "0 auto" }}>
          <h1 style={{ fontSize: "1.5rem" }}>Application error</h1>
          <p style={{ color: "#475467" }}>
            A critical error occurred. Please reload the page.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              marginTop: "1rem",
              padding: "10px 18px",
              borderRadius: "8px",
              border: "1px solid #d0d5dd",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
