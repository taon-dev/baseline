import { isSolved, moveTile, shufflePuzzle, solvedPuzzle } from './puzzle-game';
import { readRecords, saveRecord } from './puzzle-records';

describe('puppy puzzle', () => {
  it('creates a solved board with one empty square', () => {
    expect(solvedPuzzle(5)).toEqual([
      ...Array.from({ length: 24 }, (_, i) => i + 1),
      0,
    ]);
    expect(() => solvedPuzzle(4)).toThrow();
  });

  it('shuffles to a solvable unsolved board for every size', () => {
    for (let size = 5; size <= 10; size++) {
      for (let attempt = 0; attempt < 20; attempt++) {
        const tiles = shufflePuzzle(size);
        const numbers = tiles.filter(tile => tile !== 0);
        let inversions = 0;
        numbers.forEach((value, i) => {
          inversions += numbers
            .slice(i + 1)
            .filter(other => value > other).length;
        });
        const rowFromBottom = size - Math.floor(tiles.indexOf(0) / size);
        expect(
          size % 2 ? inversions % 2 : (inversions + rowFromBottom) % 2,
        ).toBe(size % 2 ? 0 : 1);
        expect(isSolved(tiles)).toBe(false);
        expect(new Set(tiles).size).toBe(size * size);
      }
    }
  });

  it('allows only adjacent moves and detects completion', () => {
    const solved = solvedPuzzle(5);
    expect(moveTile(solved, 5, 18)).toBeUndefined();
    expect(moveTile(solved, 5, 20)).toBeUndefined();
    const moved = moveTile(solved, 5, 23)!;
    expect(isSolved(moved)).toBe(false);
    expect(isSolved(moveTile(moved, 5, 24)!)).toBe(true);
    expect(isSolved(solved)).toBe(true);
  });

  it('keeps the five fastest records separately per size', () => {
    const data = new Map<string, string>();
    const storage: Storage = {
      get length() {
        return data.size;
      },
      clear: () => data.clear(),
      getItem: key => data.get(key) ?? null,
      key: index => [...data.keys()][index] ?? null,
      removeItem: key => {
        data.delete(key);
      },
      setItem: (key, value) => {
        data.set(key, value);
      },
    };
    for (let i = 0; i < 7; i++) {
      saveRecord(storage, {
        gameId: `${i}`,
        puzzleSize: 5,
        pictureId: 'puppy',
        durationMs: (7 - i) * 1000,
        movesCount: i + 1,
        createdAt: new Date().toISOString(),
      });
    }
    saveRecord(storage, {
      gameId: 'other',
      puzzleSize: 6,
      pictureId: 'puppy',
      durationMs: 9000,
      movesCount: 1,
      createdAt: new Date().toISOString(),
    });
    expect(
      readRecords(storage)
        .filter(item => item.puzzleSize === 5)
        .map(item => item.durationMs),
    ).toEqual([1000, 2000, 3000, 4000, 5000]);
    expect(
      readRecords(storage).filter(item => item.puzzleSize === 6),
    ).toHaveLength(1);
  });
});
