export const pad2 = (n: number) => String(n).padStart(2, "0");

export const pluralize = (count: number, word: string, plural = `${word}s`) =>
  `${count} ${count === 1 ? word : plural}`;
