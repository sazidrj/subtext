"use client";

import { useState, type FormEvent } from "react";
import { Icons } from "./icons";
import { type TranscriptSegment } from "@/lib/youtube";

interface Props {
  onTranscript: (data: { videoId: string; title: string; segments: TranscriptSegment[] }) => void;
}

const PLACEHOLDER_URL = "https://youtu.be/dQw4w9WgXcQ";

const FAKE_LINES = [
  { t: "00:00", s: "Welcome back. Today we're diving into something I've been thinking about for months." },
  { t: "00:07", s: "It's the difference between watching something and actually understanding it." },
  { t: "00:14", s: "Most of what we watch online — it just kind of… disappears.", hi: true },
  { t: "00:21", s: "You finish the video, close the tab, and a week later you can't remember the point." },
  { t: "00:29", s: "So I started saving transcripts. And it changed how I learn from video entirely." },
];

export function Hero({ onTranscript }: Props) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const input = url.trim() || PLACEHOLDER_URL;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/transcript?url=${encodeURIComponent(input)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch transcript");
      onTranscript(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      style={{
        position: "relative",
        paddingTop: 88,
        paddingBottom: 56,
        overflow: "hidden",
      }}
    >
      {/* glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: "50%",
          top: -120,
          transform: "translateX(-50%)",
          width: 1100,
          height: 520,
          pointerEvents: "none",
          background:
            "radial-gradient(50% 50% at 50% 50%, color-mix(in oklab, var(--accent) 40%, transparent) 0%, transparent 70%)",
          opacity: 0.25,
          filter: "blur(20px)",
        }}
      />

      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "0 40px",
          position: "relative",
          textAlign: "center",
        }}
      >
        {/* Eyebrow */}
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
            className="pulse-dot"
            style={{
              width: 6,
              height: 6,
              borderRadius: 999,
              background: "var(--accent)",
              boxShadow: "0 0 12px var(--accent)",
            }}
          />
          AI transcripts for video · v1.0
        </div>

        <h1
          style={{
            margin: "24px auto 18px",
            maxWidth: 920,
            fontSize: "clamp(48px, 8vw, 92px)",
            lineHeight: 0.96,
            letterSpacing: "-0.035em",
            fontWeight: 600,
          }}
        >
          Read what
          <br />
          they actually said.
        </h1>

        <p
          style={{
            margin: "0 auto",
            maxWidth: 620,
            color: "var(--fg-2)",
            fontSize: 19,
            lineHeight: 1.5,
          }}
        >
          Paste any YouTube link. Subtext returns a clean, timestamped transcript you can search,
          chat with, highlight, and export — in seconds.
        </p>

        {/* URL bar */}
        <form onSubmit={handleSubmit}>
          <div
            style={{
              margin: "40px auto 0",
              maxWidth: 620,
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: 6,
              borderRadius: 14,
              background: "var(--card)",
              border: "1px solid var(--line-2)",
              boxShadow: "0 1px 0 rgba(255,255,255,.04) inset, 0 30px 60px -30px rgba(0,0,0,.6)",
              position: "relative",
            }}
          >
            <div
              className="mono"
              style={{ padding: "0 12px", color: "var(--fg-3)", fontSize: 13, flexShrink: 0 }}
            >
              <Icons.Youtube style={{ width: 16, height: 16 }} />
            </div>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={PLACEHOLDER_URL}
              disabled={loading}
              style={{
                flex: 1,
                background: "transparent",
                border: 0,
                outline: 0,
                color: "var(--fg)",
                fontSize: 15,
                fontFamily: "var(--font-geist-mono)",
                padding: "12px 0",
                minWidth: 0,
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                background: "var(--accent)",
                color: "var(--accent-ink)",
                border: 0,
                padding: "12px 18px",
                borderRadius: 10,
                fontWeight: 600,
                fontSize: 14,
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.7 : 1,
                fontFamily: "inherit",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {loading ? <Icons.Loader /> : <Icons.Sparkle />}
              {loading ? "Fetching…" : "Transcribe"}
            </button>
          </div>
        </form>

        {error && (
          <div
            style={{
              margin: "12px auto 0",
              maxWidth: 620,
              padding: "10px 14px",
              background: "rgba(255,60,60,.08)",
              border: "1px solid rgba(255,60,60,.2)",
              borderRadius: 8,
              fontSize: 13,
              color: "#ff6b6b",
              textAlign: "left",
            }}
          >
            {error}
          </div>
        )}

        <div
          className="mono"
          style={{
            marginTop: 18,
            color: "var(--fg-3)",
            fontSize: 12,
            letterSpacing: ".06em",
            display: "flex",
            justifyContent: "center",
            gap: 18,
            flexWrap: "wrap",
          }}
        >
          <span>NO API KEY NEEDED</span>
          <span style={{ color: "var(--line-2)" }}>·</span>
          <span>INSTANT RESULTS</span>
          <span style={{ color: "var(--line-2)" }}>·</span>
          <span>AI-POWERED</span>
        </div>
      </div>

      {/* Preview card */}
      <div style={{ maxWidth: 1240, margin: "64px auto 0", padding: "0 40px" }}>
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--line-2)",
            borderRadius: 18,
            overflow: "hidden",
            boxShadow:
              "0 40px 120px -40px rgba(0,0,0,.7), 0 2px 0 rgba(255,255,255,.03) inset",
          }}
        >
          {/* Window chrome */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 16px",
              borderBottom: "1px solid var(--line)",
              background: "color-mix(in oklab, var(--card) 70%, var(--bg))",
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    background: i === 0 ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.08)",
                    display: "inline-block",
                  }}
                />
              ))}
            </div>
            <div className="mono" style={{ fontSize: 12, color: "var(--fg-3)" }}>
              subtext.app / clip / what-makes-ideas-stick
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--fg-3)", display: "flex", gap: 12 }}>
              <span>EN</span>
              <span>·</span>
              <span>12:48</span>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              minHeight: 400,
            }}
          >
            {/* Fake video panel */}
            <div
              style={{
                borderRight: "1px solid var(--line)",
                background: "linear-gradient(135deg, #1a1d21, #0f1114)",
                padding: 20,
              }}
            >
              <div
                style={{
                  position: "relative",
                  aspectRatio: "16/10",
                  borderRadius: 12,
                  overflow: "hidden",
                  background:
                    "radial-gradient(120% 80% at 30% 20%, #3a3f48 0%, #1a1d22 55%, #0a0c0f 100%)",
                  border: "1px solid var(--line-2)",
                }}
              >
                <svg
                  viewBox="0 0 400 250"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
                >
                  <defs>
                    <radialGradient id="rg1" cx="50%" cy="40%" r="55%">
                      <stop offset="0%" stopColor="#5a626d" />
                      <stop offset="60%" stopColor="#272b32" />
                      <stop offset="100%" stopColor="#0a0c0f" />
                    </radialGradient>
                  </defs>
                  <rect width={400} height={250} fill="url(#rg1)" />
                  <ellipse cx={200} cy={155} rx={55} ry={68} fill="#11141a" />
                  <circle cx={200} cy={105} r={32} fill="#11141a" />
                </svg>
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%,-50%)",
                    width: 56,
                    height: 56,
                    borderRadius: 999,
                    background: "var(--accent)",
                    color: "var(--accent-ink)",
                    display: "grid",
                    placeItems: "center",
                    boxShadow: "0 0 60px color-mix(in oklab, var(--accent) 50%, transparent)",
                  }}
                >
                  <Icons.Play width={20} height={20} />
                </div>
              </div>

              {/* Chat bubble preview */}
              <div
                style={{
                  marginTop: 16,
                  padding: 12,
                  borderRadius: 10,
                  border: "1px solid var(--line-2)",
                  background: "color-mix(in oklab, var(--bg) 70%, transparent)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <span style={{ color: "var(--accent)" }}>
                    <Icons.Chat />
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>Ask this video</span>
                </div>
                <div
                  style={{
                    alignSelf: "flex-end",
                    background: "var(--accent)",
                    color: "var(--accent-ink)",
                    padding: "7px 10px",
                    borderRadius: 10,
                    borderTopRightRadius: 3,
                    fontSize: 12,
                    fontWeight: 500,
                    display: "inline-block",
                    marginBottom: 6,
                  }}
                >
                  What&apos;s the main point?
                </div>
                <div
                  style={{
                    border: "1px solid var(--line)",
                    padding: "7px 10px",
                    borderRadius: 10,
                    borderTopLeftRadius: 3,
                    fontSize: 12,
                    color: "var(--fg-2)",
                    lineHeight: 1.5,
                  }}
                >
                  He argues transcripts unlock a new way to process video —{" "}
                  <span className="mono" style={{ color: "var(--accent)", fontSize: 11 }}>
                    [00:29]
                  </span>
                </div>
              </div>
            </div>

            {/* Fake transcript panel */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 18px",
                  borderBottom: "1px solid var(--line)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <strong style={{ fontSize: 14, fontWeight: 600 }}>Transcript</strong>
                  <span className="mono" style={{ fontSize: 11, color: "var(--fg-3)" }}>
                    2,148 words
                  </span>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {["TXT", "SRT", "MD"].map((x) => (
                    <span
                      key={x}
                      className="mono"
                      style={{
                        fontSize: 11,
                        padding: "4px 8px",
                        borderRadius: 6,
                        border: "1px solid var(--line)",
                        color: "var(--fg-2)",
                      }}
                    >
                      {x}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  padding: "10px 18px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                {FAKE_LINES.map((l, i) => (
                  <div
                    key={i}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "56px 1fr",
                      gap: 14,
                      padding: "6px 8px",
                      borderRadius: 8,
                      background: l.hi
                        ? "color-mix(in oklab, var(--accent) 10%, transparent)"
                        : "transparent",
                    }}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: 12,
                        color: l.hi ? "var(--accent)" : "var(--fg-3)",
                        paddingTop: 2,
                      }}
                    >
                      {l.t}
                    </span>
                    <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--fg)" }}>
                      {l.hi ? (
                        <>
                          Most of what we watch online —{" "}
                          <mark
                            style={{
                              background: "color-mix(in oklab, var(--accent) 35%, transparent)",
                              color: "var(--fg)",
                              padding: "1px 3px",
                              borderRadius: 3,
                            }}
                          >
                            it just kind of… disappears.
                          </mark>
                        </>
                      ) : (
                        l.s
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
