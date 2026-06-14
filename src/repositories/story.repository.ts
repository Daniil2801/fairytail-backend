import { prisma } from "../lib/prisma";

export async function createStoryRecord(data: {
  title: string;
  content: string;
  childName: string;
  age: number;
  theme: string;
  userId: string;
  imageUrl?: string;
}) {
  return prisma.story.create({
    data,
  });
}