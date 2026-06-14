import { Request, Response } from "express";
import bcrypt from "bcrypt";

import { prisma } from "../lib/prisma";
import { generateAccessToken } from "../services/jwt.service";

export async function register(
  req: Request,
  res: Response
) {
  const { email, password } = req.body;

  const existing = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existing) {
    return res.status(400).json({
      message: "User already exists",
    });
  }

  const passwordHash = await bcrypt.hash(
    password,
    10
  );

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
    },
  });

  const token = generateAccessToken(user.id);

  return res.json({
    token,
    user,
  });
}

export async function login(
  req: Request,
  res: Response
) {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const valid = await bcrypt.compare(
    password,
    user.passwordHash
  );

  if (!valid) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const token = generateAccessToken(user.id);

  return res.json({
    token,
    user,
  });
}