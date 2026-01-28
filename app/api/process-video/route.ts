import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { LectureBlueprintSchema } from "@/lib/schemas";
import { z } from "zod";

const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not defined");
}

const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: NextRequest) {
  try {
    const { videoUrl } = await req.json();

    if (!videoUrl) {
      return NextResponse.json({ error: "videoUrl is required" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash", 
        generationConfig: {
            responseMimeType: "application/json"
        }
    });

    const videoPart = {
      fileData: {
        fileUri: videoUrl,
        mimeType: "video/mp4",
      },
    };

    const prompt = `
      Analyze the provided video and generate a detailed "Lecture Blueprint".
      The blueprint should structure the video content into logical sections and subsections.
      For each subsection, provide a timestamp in "MM:SS" or "HH:MM:SS" format where it starts.
      
      Return a JSON object strictly matching this structure:
      {
        "title": "Title of the lecture",
        "sections": [
          {
            "id": "section-1",
            "title": "Section Title",
            "subsections": [
              { "id": "sub-1-1", "title": "Subsection Title", "timestamp": "00:00" }
            ]
          }
        ]
      }
    `;

    const result = await model.generateContent([videoPart, prompt]);
    const responseText = result.response.text();

    console.log("Gemini Response:", responseText);

    try {
        const jsonResponse = JSON.parse(responseText);
        const parsedData = LectureBlueprintSchema.parse(jsonResponse);
        return NextResponse.json(parsedData);
    } catch (parseError) {
        console.error("Validation Error:", parseError);
        console.error("Raw Response:", responseText);
        return NextResponse.json({ error: "Failed to parse or validate Gemini response", details: responseText }, { status: 500 });
    }

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
