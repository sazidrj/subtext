const STATS = [
  { v: "~5s", l: "Average fetch time" },
  { v: "Free", l: "No API key needed" },
  { v: "AI", l: "Powered by Claude" },
  { v: "3", l: "Export formats" },
];

export function Stats() {
  return (
    <section style={{ padding: "80px 0", borderTop: "1px solid var(--line)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 40px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            borderTop: "1px solid var(--line)",
            borderBottom: "1px solid var(--line)",
          }}
        >
          {STATS.map((s, i) => (
            <div
              key={s.l}
              style={{
                padding: "32px 24px",
                borderRight: i < STATS.length - 1 ? "1px solid var(--line)" : "none",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div
                style={{
                  fontSize: 44,
                  fontWeight: 600,
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  color: "var(--fg)",
                }}
              >
                {s.v}
              </div>
              <div
                className="mono"
                style={{
                  fontSize: 12,
                  color: "var(--fg-3)",
                  letterSpacing: ".04em",
                  textTransform: "uppercase",
                }}
              >
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
