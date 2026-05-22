const STEPS = [
  {
    n: "01",
    h: "Paste a YouTube link",
    b: "Drop in any youtube.com or youtu.be URL. No account or API key needed.",
  },
  {
    n: "02",
    h: "Transcript in seconds",
    b: "We fetch the captions directly from YouTube and clean them up instantly.",
  },
  {
    n: "03",
    h: "Read, search, export",
    b: "Search full text, chat with AI, and export to TXT, SRT, or Markdown.",
  },
];

export function HowItWorks() {
  return (
    <section style={{ padding: "120px 0", borderTop: "1px solid var(--line)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 40px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            marginBottom: 48,
            flexWrap: "wrap",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 11,
              letterSpacing: ".12em",
              textTransform: "uppercase" as const,
              color: "var(--fg-2)",
              padding: "6px 10px",
              border: "1px solid var(--line)",
              borderRadius: 999,
              background: "color-mix(in oklab, var(--card) 60%, transparent)",
              fontFamily: "var(--font-geist-mono)",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: 999,
                background: "var(--accent)",
                boxShadow: "0 0 12px var(--accent)",
              }}
            />
            How it works
          </div>
          <span className="mono" style={{ fontSize: 12, color: "var(--fg-3)" }}>
            3 steps, ~5 seconds
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              style={{
                padding: 28,
                borderRadius: 14,
                border: "1px solid var(--line)",
                background: "var(--card)",
                position: "relative",
              }}
            >
              <div className="mono" style={{ fontSize: 11, letterSpacing: ".08em", color: "var(--accent)" }}>
                {s.n}
              </div>
              <h3 style={{ margin: "10px 0 12px", fontSize: 24, letterSpacing: "-0.02em", fontWeight: 600 }}>
                {s.h}
              </h3>
              <p style={{ margin: 0, color: "var(--fg-2)", fontSize: 15, lineHeight: 1.55 }}>{s.b}</p>
              {i < 2 && (
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    right: -14,
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    background: "var(--bg)",
                    border: "1px solid var(--line)",
                    display: "grid",
                    placeItems: "center",
                    color: "var(--fg-3)",
                    zIndex: 2,
                    fontSize: 14,
                  }}
                >
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
