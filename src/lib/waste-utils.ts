import type { WasteItem } from '@/types/waste';

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/gi, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Memecah ketikan pengguna menjadi kata, lalu memfilter benda yang setiap katanya
 * cocok dengan awal minimal satu kata pada nama benda atau daftar kata kuncinya.
 */
export function searchWasteItems(items: WasteItem[], rawQuery: string): WasteItem[] {
  const queryWords = tokenize(rawQuery);
  if (queryWords.length === 0) {
    return [];
  }

  return items.filter((item) => {
    const candidateTokens = [
      ...tokenize(item.nama),
      ...item.kata_kunci.flatMap((kw) => tokenize(kw)),
    ];

    return queryWords.every((qWord) =>
      candidateTokens.some((token) => token.startsWith(qWord))
    );
  });
}

/**
 * Mengacak array menggunakan algoritma Fisher-Yates (non-mutating).
 */
export function shuffleFisherYates<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Mengambil N soal acak pertama untuk sesi kuis (default 8 soal).
 */
export function pickQuizQuestions(items: readonly WasteItem[], count = 8): WasteItem[] {
  return shuffleFisherYates(items).slice(0, Math.min(count, items.length));
}
