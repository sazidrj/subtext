"use client";

import { useState } from "react";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { HowItWorks } from "@/components/how-it-works";
import { Stats } from "@/components/stats";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";
import { TranscriptView } from "@/components/transcript-view";
import { type TranscriptSegment } from "@/lib/youtube";

interface TranscriptData {
  videoId: string;
  title: string;
  segments: TranscriptSegment[];
}

export default function Page() {
  const [transcript, setTranscript] = useState<TranscriptData | null>(null);

  if (transcript) {
    return (
      <>
        <Nav />
        <TranscriptView
          videoId={transcript.videoId}
          title={transcript.title}
          segments={transcript.segments}
          onReset={() => setTranscript(null)}
        />
      </>
    );
  }

  return (
    <>
      <Nav />
      <main id="top">
        <Hero onTranscript={setTranscript} />
        <Features />
        <HowItWorks />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
