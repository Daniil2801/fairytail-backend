import { prisma } from "../lib/prisma";
import { AuthRequest } from "../middleware/auth.middleware";
import { Request, Response } from "express";

export async function getProfile(
  req: AuthRequest,
  res: Response
) {
  const user = await prisma.user.findUnique({
    where: {
      id: req.userId!,
    },
    select: {
      email: true,
      freeStoriesLeft: true,
      isPremium: true,

      _count: {
        select: {
          stories: true,
        },
      },
    },
  });

  return res.json(user);
}