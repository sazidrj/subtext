import { Icons } from "./icons";

export function CTA() {
  return (
    <section style={{ padding: "120px 0", borderTop: "1px solid var(--line)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 40px" }}>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            padding: "80px 40px",
            borderRadius: 24,
            background: "var(--accent)",
            color: "var(--accent-ink)",
            textAlign: "center",
          }}
        >
          {/* halftone dots */}
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.12,
              backgroundImage: "radial-gradient(currentColor 1px, transparent 1.5px)",
              backgroundSize: "14px 14px",
            }}
          />
          <div style={{ position: "relative" }}>
            <h2
              style={{
                margin: "0 auto 18px",
                maxWidth: 760,
                fontSize: "clamp(40px, 6vw, 72px)",
                lineHeight: 0.98,
                letterSpacing: "-0.035em",
                fontWeight: 600,
              }}
            >
              Stop scrubbing.
              <br />
              Start reading.
            </h2>
            <p
              style={{
                margin: "0 auto 32px",
                maxWidth: 520,
                fontSize: 18,
                opacity: 0.8,
                lineHeight: 1.5,
              }}
            >
              Paste your first YouTube link below. No account, no waitlist, no nonsense.
            </p>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
              <a href="#top">
                <button
                  style={{
                    background: "var(--accent-ink)",
                    color: "var(--accent)",
                    border: 0,
                    padding: "14px 22px",
                    borderRadius: 12,
                    fontWeight: 600,
                    fontSize: 15,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: "inherit",
                  }}
                >
                  Try it free <Icons.ArrowRight />
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
