const KEY = 'skillfort-best-scores';
type Scores = Record<string, number>;

export function readBest(): Scores {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Scores;
  } catch {
    return {};
  }
}

export function saveBest(id: string, score: number): Scores {
  const scores = readBest();
  const next = { ...scores, [id]: Math.max(score, scores[id] ?? 0) };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked. The score still shows for this visit.
  }
  return next;
}
