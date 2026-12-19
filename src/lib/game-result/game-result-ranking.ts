import { LeaderboardEntry } from './game-result.models';

export type RankedGameResult = LeaderboardEntry & { playerId: number };

export const topPlayers = (results: RankedGameResult[]): LeaderboardEntry[] => {
  const seen = new Set<number>();
  const entries: LeaderboardEntry[] = [];
  for (const result of [...results].sort(
    (a, b) => a.durationMs - b.durationMs || a.movesCount - b.movesCount,
  )) {
    if (seen.has(result.playerId)) continue;
    seen.add(result.playerId);
    entries.push({
      displayName: result.displayName,
      durationMs: result.durationMs,
      movesCount: result.movesCount,
    });
    if (entries.length === 10) break;
  }
  return entries;
};
