"use client";

import { Icons } from "./icons";

export function Nav() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        background: "color-mix(in oklab, var(--bg) 80%, transparent)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid var(--line)",
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "0 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 64,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--accent)" }}>
          <Icons.Logo />
          <span
            style={{
              fontWeight: 700,
              fontSize: 17,
              letterSpacing: "-0.01em",
              color: "var(--fg)",
            }}
          >
            Subtext
          </span>
          <span
            className="mono"
            style={{
              fontSize: 10,
              color: "var(--fg-3)",
              marginLeft: 6,
              padding: "3px 7px",
              border: "1px solid var(--line)",
              borderRadius: 6,
            }}
          >
            BETA
          </span>
        </div>

        {/* Nav links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            color: "var(--fg-2)",
            fontSize: 14,
          }}
        >
          {["Product", "How it works", "Pricing", "Changelog"].map((l) => (
            <a key={l} href="#" style={{ color: "var(--fg-2)", textDecoration: "none" }}>
              {l}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a href="#" style={{ color: "var(--fg-2)", textDecoration: "none", fontSize: 14 }}>
            Sign in
          </a>
          <button
            style={{
              background: "var(--accent)",
              color: "var(--accent-ink)",
              border: 0,
              padding: "8px 14px",
              borderRadius: 8,
              fontWeight: 600,
              fontSize: 13,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              cursor: "pointer",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            Try free <Icons.ArrowRight />
          </button>
        </div>
      </div>
    </nav>
  );
}
