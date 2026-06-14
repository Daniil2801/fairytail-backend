import { z } from "zod";

export const createStorySchema = z.object({
  childName: z.string().min(1).max(50),
  age: z.number().min(2).max(18),
  theme: z.string().min(1).max(100),
  favoriteAnimal: z.string().min(1).max(50),
});