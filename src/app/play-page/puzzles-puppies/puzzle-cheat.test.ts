import { PuzzleCheatDetector } from './puzzle-cheat';

const corners = [
  [10, 10],
  [10, 90],
  [90, 90],
  [90, 10],
];

const tap = (
  detector: PuzzleCheatDetector,
  corner: number,
  time: number,
): boolean =>
  detector.tap(corners[corner][0], corners[corner][1], 100, 100, time);

describe('puzzle cheat gesture', () => {
  it('accepts four double taps in counterclockwise order at the time limits', () => {
    const detector = new PuzzleCheatDetector();
    const times = [0, 400, 1500, 1900, 3000, 3400, 4600, 5000];
    times.forEach((time, index) => {
      expect(tap(detector, Math.floor(index / 2), time)).toBe(index === 7);
    });
    expect(detector.suppressMove).toBe(false);
  });

  it('resets for an incorrect corner or a tap outside the corners', () => {
    const detector = new PuzzleCheatDetector();
    tap(detector, 0, 0);
    tap(detector, 0, 100);
    tap(detector, 2, 200);
    expect(detector.suppressMove).toBe(false);
    for (let index = 2; index < 8; index++) {
      expect(tap(detector, Math.floor(index / 2), index * 100)).toBe(false);
    }
    tap(detector, 0, 1000);
    tap(detector, 0, 1100);
    expect(detector.tap(50, 50, 100, 100, 1200)).toBe(false);
    expect(detector.suppressMove).toBe(false);
  });

  it('resets after a late second tap or a sequence longer than five seconds', () => {
    const detector = new PuzzleCheatDetector();
    tap(detector, 0, 0);
    tap(detector, 0, 401);
    expect(tap(detector, 1, 500)).toBe(false);
    expect(detector.suppressMove).toBe(false);
    [1000, 1100, 2000, 2100, 3000, 3100, 5900].forEach((time, index) =>
      tap(detector, Math.floor(index / 2), time),
    );
    expect(tap(detector, 3, 6001)).toBe(false);
  });

  it('uses the current board dimensions', () => {
    const detector = new PuzzleCheatDetector();
    for (let index = 0; index < 8; index++) {
      const [x, y] = corners[Math.floor(index / 2)];
      expect(detector.tap(x * 3, y * 2, 300, 200, index * 100)).toBe(
        index === 7,
      );
    }
  });
});
