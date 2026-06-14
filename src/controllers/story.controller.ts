import { Request, Response } from "express";
import { generateStory } from "../services/openai.service";
import { AuthRequest } from "../middleware/auth.middleware";
import { prisma } from "../lib/prisma";
import { createStoryRecord } from "../repositories/story.repository";
import { createStorySchema } from "../validators/story.validator";

const imageUrl =
  "https://placehold.co/1024x1024";

export async function createStory(
  req: AuthRequest,
  res: Response
) {
  const user = await prisma.user.findUnique({
    where: {
      id: req.userId!,
    },
  });

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  if (
    !user.isPremium &&
    user.freeStoriesLeft <= 0
  ) {
    return res.status(403).json({
      code: "LIMIT_REACHED",
      message: "Free limit reached",
    });
  }

  const validation =
  createStorySchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      message: "Invalid data",
      errors: validation.error.flatten(),
    });
  }

  try {
    const storyText = await generateStory(req.body);

    const story = await createStoryRecord({
      title: req.body.theme,
      content: storyText || "",
      childName: req.body.childName,
      age: req.body.age,
      theme: req.body.theme,
      userId: req.userId!,
      imageUrl,
    });

    if (!user.isPremium) {
      await prisma.user.update({
        where: {
          id: user.id,
        },
        data: {
          freeStoriesLeft: {
            decrement: 1,
          },
        },
      });
    }

    return res.json(story);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Story generation failed",
    });
  }
}

export async function getMyStories(
  req: AuthRequest,
  res: Response
) {
  const stories = await prisma.story.findMany({
    where: {
      userId: req.userId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return res.json(stories);
}

export async function getStoryById(
  req: AuthRequest,
  res: Response
) {
  const story = await prisma.story.findFirst({
    where: {
      id: String(req.params.id),
      userId: req.userId,
    },
  });

  if (!story) {
    return res
      .status(404)
      .json({ message: "Not found" });
  }

  return res.json(story);
}

export async function deleteStory(
  req: AuthRequest,
  res: Response
) {
  const story = await prisma.story.findFirst({
    where: {
      id: String(req.params.id),
      userId: req.userId,
    },
  });

  if (!story) {
    return res.status(404).json({
      message: "Story not found",
    });
  }

  await prisma.story.delete({
    where: {
      id: story.id,
    },
  });

  return res.json({
    success: true,
  });
}

export async function toggleFavorite(
  req: AuthRequest,
  res: Response
) {
  const story = await prisma.story.findFirst({
    where: {
      id: String(req.params.id),
      userId: req.userId,
    },
  });

  if (!story) {
    return res.status(404).json({
      message: "Not found",
    });
  }

  const updated =
    await prisma.story.update({
      where: {
        id: story.id,
      },
      data: {
        isFavorite:
          !story.isFavorite,
      },
    });

  return res.json(updated);
}