import OpenAI from "openai";

import { env } from "../config/env";

const openai = new OpenAI({
  apiKey: env.OPENAI_API_KEY,
});

export interface StoryRequest {
  childName: string;
  age: number;
  theme: string;
  favoriteAnimal: string;
}

export async function generateStory(
  data: StoryRequest
) {
  const prompt = `
Напиши добрую детскую сказку.

Имя ребенка: ${data.childName}
Возраст: ${data.age}
Тема: ${data.theme}
Любимое животное: ${data.favoriteAnimal}

Требования:
- объем 600-900 слов
- простой русский язык
- счастливый конец
- без насилия
- обучающий смысл
- раздели на абзацы

Верни только текст сказки.
`;

  const response =
    await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      temperature: 0.9,
      messages: [
        {
          role: "system",
          content:
            "Ты профессиональный детский писатель.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

  return (
    response.choices[0]
      .message.content || ""
  );
}