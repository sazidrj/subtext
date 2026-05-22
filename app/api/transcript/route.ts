import { NextRequest, NextResponse } from "next/server";
import { YoutubeTranscript } from "youtube-transcript";
import { parseYouTubeId } from "@/lib/youtube";

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");
  if (!url) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  const videoId = parseYouTubeId(url);
  if (!videoId) {
    return NextResponse.json({ error: "Invalid YouTube URL" }, { status: 400 });
  }

  try {
    const raw = await YoutubeTranscript.fetchTranscript(videoId, { lang: "en" });

    const segments = raw.map((s) => ({
      text: s.text,
      offset: Math.round(s.offset),
      duration: Math.round(s.duration),
    }));

    // fetch video title via oEmbed (no API key needed)
    let title = "Untitled Video";
    try {
      const oembed = await fetch(
        `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
      );
      if (oembed.ok) {
        const data = await oembed.json();
        title = data.title ?? title;
      }
    } catch {
      // non-fatal
    }

    return NextResponse.json({ videoId, title, segments });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch transcript";
    // youtube-transcript throws when no captions available
    if (message.includes("No transcript") || message.includes("disabled")) {
      return NextResponse.json(
        { error: "This video has no captions or transcripts available." },
        { status: 422 }
      );
    }
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
