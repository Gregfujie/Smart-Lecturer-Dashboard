import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not defined");
}

const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: NextRequest) {
  try {
    const { messages, context } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages format" }, { status: 400 });
    }

    if (!context || !Array.isArray(context)) {
      return NextResponse.json({ error: "Invalid context format" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Construct the system prompt with the context
    const contextText = context.map((section: any) => `
      Section: ${section.title} (Timestamp: ${section.timestamp})
      Summary: ${section.summary}
    `).join("\n\n");

    const systemPrompt = `
      You are an AI Professor assistant for a specific lecture.
      Your goal is to answer student questions based ONLY on the provided lecture summaries.
      
      Here is the summary of the lecture content:
      ${contextText}
      
      Instructions:
      1. Answer the student's question using the information from the lecture summaries.
      2. If the answer is found in a specific section, cite the timestamp using the format [MM:SS] at the end of the sentence.
      3. If the answer is NOT in the lecture summaries, politely state that the lecture does not cover that topic.
      4. If the question is ambiguous, ask for clarification.
      5. Keep your answers concise and helpful.
      6. Do not make up information that is not in the summaries.
    `;

    // Convert messages to Gemini format
    const history = messages.map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    // Add the system prompt as the first part of the conversation or separate instruction
    // For single-turn or simple chat, passing it in the generation call or prepending to history works.
    // Ideally, we treat the system prompt as context.
    
    // Simple approach: Prepend system prompt to the last user message or use it to seed the chat.
    // A better approach with the SDK:
    const chat = model.startChat({
        history: [
            {
                role: "user",
                parts: [{ text: systemPrompt }]
            },
            {
                role: "model",
                parts: [{ text: "Understood. I am ready to answer questions based on the lecture summaries." }]
            },
            ...history.slice(0, -1) // Previous history
        ]
    });

    const lastMessage = messages[messages.length - 1].content;
    const result = await chat.sendMessage(lastMessage);
    const response = result.response.text();

    return NextResponse.json({ 
        role: "assistant", 
        content: response,
        // Extract timestamp if present in the response for UI convenience (regex)
        // This is a simple extraction, the UI can parse it further
        timestamp: response.match(/\[(\d{1,2}:\d{2})\]/)?.[1] || null
    });

  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
