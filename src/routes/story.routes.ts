import { Router } from "express";
import { createStory, getMyStories, getStoryById, deleteStory, toggleFavorite } from "../controllers/story.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post(
    "/generate",
    authMiddleware,
    createStory
);

router.get(
  "/my",
  authMiddleware,
  getMyStories
);

router.get(
  "/:id",
  authMiddleware,
  getStoryById
);

router.delete(
  "/:id",
  authMiddleware,
  deleteStory
);

router.patch(
  "/:id/favorite",
  authMiddleware,
  toggleFavorite
);

export default router;