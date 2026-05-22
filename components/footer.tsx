import { Icons } from "./icons";

const COLS: [string, string[]][] = [
  ["Product", ["Transcribe", "AI Chat", "Exports", "API", "Changelog"]],
  ["Company", ["About", "Blog", "Customers", "Careers", "Press"]],
  ["Resources", ["Docs", "Guides", "Status", "Privacy", "Terms"]],
];

export function Footer() {
  return (
    <footer style={{ padding: "80px 0 40px", borderTop: "1px solid var(--line)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr repeat(3, 1fr)", gap: 60 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--accent)" }}>
              <Icons.Logo />
              <span style={{ fontWeight: 700, fontSize: 18, color: "var(--fg)" }}>Subtext</span>
            </div>
            <p style={{ marginTop: 14, color: "var(--fg-2)", fontSize: 14, lineHeight: 1.6, maxWidth: 280 }}>
              The transcript layer for anyone who learns from video.
            </p>
            <div
              className="mono"
              style={{ marginTop: 24, fontSize: 11, color: "var(--fg-3)", letterSpacing: ".06em" }}
            >
              © 2026 SUBTEXT · BUILT WITH NEXT.JS
            </div>
          </div>
          {COLS.map(([h, items]) => (
            <div key={h}>
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                  color: "var(--fg-3)",
                  marginBottom: 16,
                }}
              >
                {h}
              </div>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {items.map((x) => (
                  <li key={x}>
                    <a
                      href="#"
                      style={{ color: "var(--fg)", fontSize: 14, textDecoration: "none" }}
                    >
                      {x}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 72,
            paddingTop: 24,
            borderTop: "1px solid var(--line)",
            fontSize: "min(22vw, 260px)",
            lineHeight: 0.85,
            letterSpacing: "-0.06em",
            fontWeight: 700,
            color: "color-mix(in oklab, var(--accent) 60%, var(--fg))",
            textAlign: "center",
          }}
        >
          subtext.
        </div>
      </div>
    </footer>
  );
}
