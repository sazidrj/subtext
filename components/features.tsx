const FEATURES = [
  {
    label: "01 · Timestamps",
    title: "Click any line. Jump there.",
    body: "Every sentence is anchored to the exact frame it came from. Scrub, search, share — the timestamp travels with you.",
    art: <TimestampArt />,
  },
  {
    label: "02 · Conversation",
    title: "Chat with the transcript.",
    body: "Ask questions in plain English. Answers cite back to the exact moment in the video, so you can verify in one click.",
    art: <ChatArt />,
  },
  {
    label: "03 · Export",
    title: "Take it anywhere.",
    body: "TXT for clipboards. SRT for subtitles. Markdown for the second brain. One click, three formats.",
    art: <ExportArt />,
  },
  {
    label: "04 · AI Summary",
    title: "Instant TL;DR.",
    body: "Don't have 40 minutes? Get the key points, chapters, and a summary in seconds. Powered by Claude.",
    art: <SummaryArt />,
  },
];

function TimestampArt() {
  const rows = [
    { t: "00:14", s: "What if the problem isn't attention…" },
    { t: "00:21", s: "but the format we keep ideas in?", hl: true },
    { t: "00:29", s: "Text scales. Video doesn't." },
  ];
  return (
    <div style={{ borderTop: "1px dashed var(--line-2)", paddingTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
      {rows.map((r) => (
        <div key={r.t} style={{ display: "grid", gridTemplateColumns: "52px 1fr", gap: 12, alignItems: "center" }}>
          <span
            className="mono"
            style={{
              fontSize: 12,
              padding: "3px 6px",
              borderRadius: 6,
              background: r.hl ? "var(--accent)" : "transparent",
              color: r.hl ? "var(--accent-ink)" : "var(--fg-3)",
              border: r.hl ? "0" : "1px solid var(--line)",
              fontWeight: r.hl ? 600 : 400,
              textAlign: "center",
            }}
          >
            {r.t}
          </span>
          <span style={{ fontSize: 13, color: r.hl ? "var(--fg)" : "var(--fg-2)" }}>{r.s}</span>
        </div>
      ))}
    </div>
  );
}

function ChatArt() {
  return (
    <div style={{ borderTop: "1px dashed var(--line-2)", paddingTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
      <div
        style={{
          alignSelf: "flex-end",
          maxWidth: "75%",
          background: "var(--accent)",
          color: "var(--accent-ink)",
          padding: "6px 10px",
          borderRadius: 10,
          borderTopRightRadius: 3,
          fontSize: 12,
          fontWeight: 500,
        }}
      >
        Summarize his three rules
      </div>
      <div
        style={{
          alignSelf: "flex-start",
          maxWidth: "85%",
          border: "1px solid var(--line)",
          padding: "6px 10px",
          borderRadius: 10,
          borderTopLeftRadius: 3,
          fontSize: 12,
          color: "var(--fg-2)",
        }}
      >
        1. Capture verbatim · 2. Highlight one quote · 3. Revisit weekly{" "}
        <span className="mono" style={{ color: "var(--accent)" }}>[02:11]</span>
      </div>
    </div>
  );
}

function ExportArt() {
  return (
    <div
      style={{
        borderTop: "1px dashed var(--line-2)",
        paddingTop: 16,
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 8,
      }}
    >
      {[
        { ext: "TXT", note: "plain text" },
        { ext: "SRT", note: "captions" },
        { ext: "MD", note: "second brain" },
      ].map((e) => (
        <div
          key={e.ext}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "9px 10px",
            border: "1px solid var(--line)",
            borderRadius: 10,
            background: "color-mix(in oklab, var(--bg) 50%, transparent)",
          }}
        >
          <span
            className="mono"
            style={{
              fontSize: 10,
              fontWeight: 600,
              padding: "3px 5px",
              borderRadius: 4,
              background: "var(--accent)",
              color: "var(--accent-ink)",
            }}
          >
            {e.ext}
          </span>
          <span style={{ fontSize: 11, color: "var(--fg-2)" }}>{e.note}</span>
        </div>
      ))}
    </div>
  );
}

function SummaryArt() {
  return (
    <div style={{ borderTop: "1px dashed var(--line-2)", paddingTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--fg-3)", letterSpacing: ".08em" }}>
        TL;DR
      </div>
      <p style={{ margin: 0, fontSize: 13, color: "var(--fg-2)", lineHeight: 1.6 }}>
        A 40-minute talk compressed to the three insights worth keeping.{" "}
        <span className="mono" style={{ color: "var(--accent)", fontSize: 11 }}>[AI]</span>
      </p>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {["Key points", "Chapters", "Ask anything"].map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: 11,
              padding: "3px 8px",
              border: "1px solid var(--line-2)",
              borderRadius: 999,
              color: "var(--fg-3)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section
      style={{ padding: "120px 0 40px", borderTop: "1px solid var(--line)" }}
    >
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 40px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
            alignItems: "end",
            marginBottom: 56,
          }}
        >
          <div>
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
                marginBottom: 18,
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
              Built for the way you watch
            </div>
            <h2
              style={{
                marginTop: 0,
                fontSize: "clamp(36px, 4vw, 56px)",
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
                fontWeight: 600,
              }}
            >
              A transcript that
              <br />
              does more than read.
            </h2>
          </div>
          <p
            style={{
              color: "var(--fg-2)",
              fontSize: 17,
              lineHeight: 1.55,
              maxWidth: 460,
            }}
          >
            Subtext turns any YouTube video into a working document. Search, ask, and export.
            No more scrubbing the timeline for the one sentence you needed.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 28,
          }}
        >
          {FEATURES.map((f) => (
            <article
              key={f.label}
              style={{
                background: "var(--card)",
                border: "1px solid var(--line)",
                borderRadius: 14,
                padding: 28,
                display: "flex",
                flexDirection: "column",
                gap: 16,
                minHeight: 320,
              }}
            >
              <div className="mono" style={{ fontSize: 11, letterSpacing: ".08em", color: "var(--fg-3)" }}>
                {f.label}
              </div>
              <h3
                style={{
                  margin: 0,
                  fontSize: 26,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                  fontWeight: 600,
                }}
              >
                {f.title}
              </h3>
              <p style={{ margin: 0, color: "var(--fg-2)", fontSize: 15, lineHeight: 1.55, maxWidth: 400 }}>
                {f.body}
              </p>
              <div style={{ marginTop: "auto" }}>{f.art}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
