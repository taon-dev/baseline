import { topPlayers } from './game-result-ranking';

describe('leaderboard ranking', () => {
  it('uses each player’s fastest result and breaks time ties by moves', () => {
    const entries = topPlayers([
      { playerId: 1, displayName: 'A', durationMs: 2000, movesCount: 20 },
      { playerId: 2, displayName: 'B', durationMs: 1000, movesCount: 15 },
      { playerId: 1, displayName: 'A', durationMs: 1000, movesCount: 10 },
    ]);
    expect(entries.map(entry => entry.displayName)).toEqual(['A', 'B']);
    expect(entries[0].movesCount).toBe(10);
  });

  it('limits the leaderboard to ten players', () => {
    expect(
      topPlayers(
        Array.from({ length: 12 }, (_, playerId) => ({
          playerId,
          displayName: `${playerId}`,
          durationMs: playerId * 1000,
          movesCount: 1,
        })),
      ),
    ).toHaveLength(10);
  });
});
