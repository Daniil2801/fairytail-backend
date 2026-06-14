export function buildImagePrompt(
  childName: string,
  theme: string,
  animal: string
) {
  return `
Children's fairytale illustration.

${childName}
Theme: ${theme}
Animal: ${animal}

Cute Disney style.
Bright colors.
Storybook art.
`;
}