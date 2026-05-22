"use client";

import { useState, useCallback } from "react";
import {
  formatTimestamp,
  segmentsToText,
  segmentsToSRT,
  segmentsToMarkdown,
  type TranscriptSegment,
} from "@/lib/youtube";
import { Icons } from "./icons";

interface Props {
  videoId: string;
  title: string;
  segments: TranscriptSegment[];
  onReset: () => void;
}

type AiMode = "summarize" | "chapters" | "qa";
const EXPORT_FORMATS = ["TXT", "SRT", "MD"] as const;

export function TranscriptView({ videoId, title, segments, onReset }: Props) {
  const [search, setSearch] = useState("");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  // AI
  const [aiMode, setAiMode] = useState<AiMode>("summarize");
  const [question, setQuestion] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  const filtered = search.trim()
    ? segments.filter((s) => s.text.toLowerCase().includes(search.toLowerCase()))
    : segments;

  const totalWords = segments.map((s) => s.text.split(/\s+/).length).reduce((a, b) => a + b, 0);
  const totalSec = segments.length
    ? Math.round((segments[segments.length - 1].offset + segments[segments.length - 1].duration) / 1000)
    : 0;

  const duration = formatTimestamp(totalSec * 1000);

  const copyAll = async () => {
    await navigator.clipboard.writeText(segmentsToText(segments));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const download = (format: (typeof EXPORT_FORMATS)[number]) => {
    let content = "";
    let ext = "";
    let mime = "text/plain";

    if (format === "TXT") {
      content = segmentsToText(segments);
      ext = "txt";
    } else if (format === "SRT") {
      content = segmentsToSRT(segments);
      ext = "srt";
    } else if (format === "MD") {
      content = segmentsToMarkdown(segments, title);
      ext = "md";
      mime = "text/markdown";
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/[^a-z0-9]/gi, "-").toLowerCase()}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const runAI = useCallback(async () => {
    setAiLoading(true);
    setAiAnswer("");
    setAiError("");
    const fullText = segmentsToText(segments);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: fullText, question, mode: aiMode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "AI request failed");
      setAiAnswer(data.answer);
    } catch (e: unknown) {
      setAiError(e instanceof Error ? e.message : "Failed");
    } finally {
      setAiLoading(false);
    }
  }, [segments, question, aiMode]);

  return (
    <div
      style={{
        maxWidth: 1240,
        margin: "0 auto",
        padding: "32px 40px 80px",
        display: "grid",
        gridTemplateColumns: "1fr 400px",
        gap: 28,
        alignItems: "start",
      }}
    >
      {/* ─── Left: Transcript ─── */}
      <div>
        {/* Video embed + header */}
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--line-2)",
            borderRadius: 18,
            overflow: "hidden",
            marginBottom: 20,
          }}
        >
          {/* Browser chrome */}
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
              youtube.com/watch?v={videoId}
            </div>
            <button
              onClick={onReset}
              style={{
                background: "transparent",
                border: "1px solid var(--line)",
                borderRadius: 6,
                color: "var(--fg-2)",
                fontSize: 12,
                padding: "3px 8px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <Icons.X /> New
            </button>
          </div>

          {/* YouTube embed */}
          <div style={{ position: "relative", paddingBottom: "42%", background: "#000" }}>
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
            />
          </div>

          {/* Title + meta */}
          <div style={{ padding: "16px 20px" }}>
            <h1 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 600, lineHeight: 1.3 }}>{title}</h1>
            <div
              className="mono"
              style={{ fontSize: 12, color: "var(--fg-3)", display: "flex", gap: 16 }}
            >
              <span>{totalWords.toLocaleString()} words</span>
              <span>·</span>
              <span>{segments.length} segments</span>
              <span>·</span>
              <span>{duration} duration</span>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 12,
            flexWrap: "wrap",
          }}
        >
          {/* Search */}
          <div
            style={{
              flex: 1,
              minWidth: 200,
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "var(--card)",
              border: "1px solid var(--line-2)",
              borderRadius: 8,
              padding: "8px 12px",
            }}
          >
            <Icons.Search style={{ color: "var(--fg-3)", flexShrink: 0 }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search transcript…"
              style={{
                flex: 1,
                background: "transparent",
                border: 0,
                outline: 0,
                color: "var(--fg)",
                fontSize: 14,
                fontFamily: "inherit",
              }}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                style={{
                  background: "transparent",
                  border: 0,
                  color: "var(--fg-3)",
                  cursor: "pointer",
                  padding: 0,
                  lineHeight: 1,
                }}
              >
                <Icons.X />
              </button>
            )}
          </div>

          {/* Copy */}
          <button
            onClick={copyAll}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              background: "var(--card)",
              border: "1px solid var(--line-2)",
              borderRadius: 8,
              color: copied ? "var(--accent)" : "var(--fg-2)",
              fontSize: 13,
              padding: "8px 12px",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {copied ? <Icons.Check /> : <Icons.Copy />}
            {copied ? "Copied!" : "Copy all"}
          </button>

          {/* Export buttons */}
          {EXPORT_FORMATS.map((fmt) => (
            <button
              key={fmt}
              onClick={() => download(fmt)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                background: "var(--card)",
                border: "1px solid var(--line-2)",
                borderRadius: 8,
                color: "var(--fg-2)",
                fontSize: 12,
                padding: "8px 10px",
                cursor: "pointer",
              }}
            >
              <span
                className="mono"
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  padding: "2px 5px",
                  borderRadius: 4,
                  background: "var(--accent)",
                  color: "var(--accent-ink)",
                }}
              >
                {fmt}
              </span>
              <Icons.Down />
            </button>
          ))}
        </div>

        {search && (
          <div
            className="mono"
            style={{ fontSize: 12, color: "var(--fg-3)", marginBottom: 8 }}
          >
            {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "{search}"
          </div>
        )}

        {/* Transcript lines */}
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--line-2)",
            borderRadius: 14,
            overflow: "hidden",
          }}
        >
          {filtered.length === 0 ? (
            <div
              style={{ padding: "40px 20px", textAlign: "center", color: "var(--fg-3)", fontSize: 14 }}
            >
              No results found.
            </div>
          ) : (
            <div style={{ maxHeight: 600, overflowY: "auto" }}>
              {filtered.map((seg, i) => (
                <div
                  key={i}
                  onClick={() => setActiveIdx(activeIdx === i ? null : i)}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "64px 1fr",
                    gap: 14,
                    padding: "10px 16px",
                    cursor: "pointer",
                    borderBottom:
                      i < filtered.length - 1 ? "1px solid var(--line)" : "none",
                    background:
                      activeIdx === i
                        ? "color-mix(in oklab, var(--accent) 8%, transparent)"
                        : "transparent",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    if (activeIdx !== i)
                      (e.currentTarget as HTMLDivElement).style.background =
                        "color-mix(in oklab, var(--fg) 4%, transparent)";
                  }}
                  onMouseLeave={(e) => {
                    if (activeIdx !== i)
                      (e.currentTarget as HTMLDivElement).style.background = "transparent";
                  }}
                >
                  <a
                    href={`https://www.youtube.com/watch?v=${videoId}&t=${Math.floor(seg.offset / 1000)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="mono"
                    style={{
                      fontSize: 12,
                      color: activeIdx === i ? "var(--accent)" : "var(--fg-3)",
                      paddingTop: 3,
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {formatTimestamp(seg.offset)}
                  </a>
                  <p
                    style={{
                      margin: 0,
                      fontSize: 15,
                      lineHeight: 1.6,
                      color: "var(--fg)",
                    }}
                    dangerouslySetInnerHTML={{
                      __html: search
                        ? seg.text.replace(
                            new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"),
                            `<mark style="background:color-mix(in oklab, var(--accent) 40%, transparent);color:var(--fg);padding:1px 3px;border-radius:3px">$1</mark>`
                          )
                        : seg.text,
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ─── Right: AI Panel ─── */}
      <div style={{ position: "sticky", top: 84 }}>
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--line-2)",
            borderRadius: 18,
            overflow: "hidden",
          }}
        >
          {/* Panel header */}
          <div
            style={{
              padding: "16px 20px",
              borderBottom: "1px solid var(--line)",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ color: "var(--accent)" }}>
              <Icons.Chat />
            </span>
            <strong style={{ fontSize: 15, fontWeight: 600 }}>AI Assistant</strong>
            <span
              className="mono"
              style={{ fontSize: 10, color: "var(--fg-3)", marginLeft: "auto" }}
            >
              GROUNDED
            </span>
          </div>

          {/* Mode tabs */}
          <div
            style={{
              display: "flex",
              borderBottom: "1px solid var(--line)",
            }}
          >
            {(["summarize", "chapters", "qa"] as AiMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setAiMode(m)}
                style={{
                  flex: 1,
                  padding: "10px 4px",
                  background: "transparent",
                  border: 0,
                  borderBottom: aiMode === m ? "2px solid var(--accent)" : "2px solid transparent",
                  color: aiMode === m ? "var(--fg)" : "var(--fg-3)",
                  fontSize: 12,
                  fontWeight: aiMode === m ? 600 : 400,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                {m === "summarize" ? "Summary" : m === "chapters" ? "Chapters" : "Ask"}
              </button>
            ))}
          </div>

          <div style={{ padding: 20 }}>
            {aiMode === "qa" && (
              <div style={{ marginBottom: 12 }}>
                <input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !aiLoading && runAI()}
                  placeholder="Ask anything about this video…"
                  style={{
                    width: "100%",
                    background: "color-mix(in oklab, var(--bg) 80%, transparent)",
                    border: "1px solid var(--line-2)",
                    borderRadius: 8,
                    padding: "10px 12px",
                    color: "var(--fg)",
                    fontSize: 14,
                    fontFamily: "inherit",
                    outline: 0,
                    boxSizing: "border-box",
                  }}
                />
              </div>
            )}

            {aiMode === "summarize" && (
              <p style={{ margin: "0 0 12px", fontSize: 13, color: "var(--fg-3)", lineHeight: 1.5 }}>
                Get a TL;DR, key points, and main topics from this video.
              </p>
            )}

            {aiMode === "chapters" && (
              <p style={{ margin: "0 0 12px", fontSize: 13, color: "var(--fg-3)", lineHeight: 1.5 }}>
                Generate timestamped chapters like YouTube chapter markers.
              </p>
            )}

            <button
              onClick={runAI}
              disabled={aiLoading || (aiMode === "qa" && !question.trim())}
              style={{
                width: "100%",
                background: "var(--accent)",
                color: "var(--accent-ink)",
                border: 0,
                borderRadius: 8,
                padding: "10px",
                fontWeight: 600,
                fontSize: 14,
                cursor: aiLoading || (aiMode === "qa" && !question.trim()) ? "not-allowed" : "pointer",
                opacity: aiLoading || (aiMode === "qa" && !question.trim()) ? 0.6 : 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                fontFamily: "inherit",
              }}
            >
              {aiLoading ? (
                <>
                  <Icons.Loader />
                  Thinking…
                </>
              ) : (
                <>
                  <Icons.Sparkle />
                  {aiMode === "summarize" ? "Summarize" : aiMode === "chapters" ? "Generate Chapters" : "Ask"}
                </>
              )}
            </button>

            {aiError && (
              <div
                style={{
                  marginTop: 12,
                  padding: "10px 12px",
                  background: "rgba(255,60,60,.08)",
                  border: "1px solid rgba(255,60,60,.2)",
                  borderRadius: 8,
                  fontSize: 13,
                  color: "#ff6b6b",
                }}
              >
                {aiError}
              </div>
            )}

            {aiAnswer && !aiLoading && (
              <div
                className="fadein"
                style={{
                  marginTop: 14,
                  padding: "14px",
                  background: "color-mix(in oklab, var(--bg) 70%, transparent)",
                  border: "1px solid var(--line)",
                  borderRadius: 10,
                  fontSize: 13,
                  lineHeight: 1.65,
                  color: "var(--fg-2)",
                  whiteSpace: "pre-wrap",
                  maxHeight: 400,
                  overflowY: "auto",
                }}
              >
                {aiAnswer}
              </div>
            )}
          </div>
        </div>

        {/* Quick stats card */}
        <div
          style={{
            marginTop: 16,
            background: "var(--card)",
            border: "1px solid var(--line-2)",
            borderRadius: 14,
            padding: "16px 20px",
          }}
        >
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-3)", marginBottom: 12, letterSpacing: ".06em" }}>
            QUICK STATS
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { label: "Words", value: totalWords.toLocaleString() },
              { label: "Segments", value: segments.length.toLocaleString() },
              { label: "Duration", value: duration },
              { label: "Avg / seg", value: `${(totalWords / Math.max(segments.length, 1)).toFixed(0)}w` },
            ].map(({ label, value }) => (
              <div key={label}>
                <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.02em" }}>{value}</div>
                <div className="mono" style={{ fontSize: 11, color: "var(--fg-3)", marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
