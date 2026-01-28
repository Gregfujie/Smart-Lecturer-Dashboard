import { z } from "zod";

export const LectureBlueprintSchema = z.object({
  title: z.string(),
  sections: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      subsections: z.array(
        z.object({
          id: z.string(),
          title: z.string(),
          timestamp: z.string(), // Format "MM:SS" or "HH:MM:SS"
          summary: z.string(), // 5-sentence summary of the subsection
        })
      ),
    })
  ),
});

export const FlashcardSchema = z.object({
  id: z.string().or(z.number()),
  question: z.string(),
  answer: z.string(),
});

// Combined schema for the API response
export const LectureDataSchema = z.object({
  blueprint: LectureBlueprintSchema,
  flashcards: z.array(FlashcardSchema),
});

export type LectureBlueprint = z.infer<typeof LectureBlueprintSchema>;
export type Flashcard = z.infer<typeof FlashcardSchema>;
export type LectureData = z.infer<typeof LectureDataSchema>;
