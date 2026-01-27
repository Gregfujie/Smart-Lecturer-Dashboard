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
        })
      ),
    })
  ),
});

export type LectureBlueprint = z.infer<typeof LectureBlueprintSchema>;
