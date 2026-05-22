import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const { transcript, question, mode } = await req.json();

  if (!transcript) {
    return NextResponse.json({ error: "Missing transcript" }, { status: 400 });
  }

  const systemPrompt = `You are an AI assistant that answers questions about YouTube video transcripts.
You have been given the full transcript of a video. Answer concisely and cite timestamps like [MM:SS] when referencing specific parts.
Only use information from the transcript — do not hallucinate.`;

  let userMessage: string;

  if (mode === "summarize") {
    userMessage = `Here is the full transcript:\n\n${transcript}\n\nPlease provide:
1. A 2-3 sentence TL;DR
2. 5 key points with timestamps
3. The main topics covered`;
  } else if (mode === "chapters") {
    userMessage = `Here is the full transcript:\n\n${transcript}\n\nGenerate a chapter list with timestamps and short titles (like YouTube chapters). Format each as: [MM:SS] Chapter Title`;
  } else {
    // Q&A mode
    if (!question) {
      return NextResponse.json({ error: "Missing question" }, { status: 400 });
    }
    userMessage = `Here is the full transcript:\n\n${transcript}\n\nUser question: ${question}`;
  }

  try {
    const response = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    });

    const text = response.content[0].type === "text" ? response.content[0].text : "";
    return NextResponse.json({ answer: text });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "AI request failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
