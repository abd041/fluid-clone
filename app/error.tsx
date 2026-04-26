"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error(error);
    }
  }, [error]);

  return (
    <main
      id="main-content"
      style={{
        maxWidth: "42rem",
        margin: "0 auto",
        padding: "4rem 1.25rem",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>
        Something went wrong
      </h1>
      <p style={{ color: "#475467", marginBottom: "1.5rem" }}>
        An unexpected error occurred. You can try again or return to the
        homepage.
      </p>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            padding: "10px 18px",
            borderRadius: "8px",
            border: "1px solid #d0d5dd",
            background: "#fff",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Try again
        </button>
        <Link
          href="/"
          style={{
            padding: "10px 18px",
            borderRadius: "8px",
            background: "#bf0b1a",
            color: "#fff",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Home
        </Link>
      </div>
    </main>
  );
}
