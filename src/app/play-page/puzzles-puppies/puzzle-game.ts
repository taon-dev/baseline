export const puzzleSizes = [5, 6, 7, 8, 9, 10] as const;

export const isPuzzleSize = (size: number): boolean =>
  Number.isInteger(size) && size >= 5 && size <= 10;

export const solvedPuzzle = (size: number): number[] => {
  if (!isPuzzleSize(size)) {
    throw new RangeError('Puzzle size must be between 5 and 10');
  }
  return Array.from({ length: size * size }, (_, index) =>
    index === size * size - 1 ? 0 : index + 1,
  );
};

export const isSolved = (tiles: number[]): boolean =>
  tiles.every((tile, index) =>
    index === tiles.length - 1 ? tile === 0 : tile === index + 1,
  );

export const moveTile = (
  tiles: number[],
  size: number,
  tileIndex: number,
): number[] | undefined => {
  const emptyIndex = tiles.indexOf(0);
  if (
    !isPuzzleSize(size) ||
    tiles.length !== size * size ||
    !Number.isInteger(tileIndex) ||
    tileIndex < 0 ||
    tileIndex >= tiles.length ||
    emptyIndex < 0 ||
    Math.abs(Math.floor(tileIndex / size) - Math.floor(emptyIndex / size)) +
      Math.abs((tileIndex % size) - (emptyIndex % size)) !==
      1
  ) {
    return undefined;
  }
  const next = [...tiles];
  [next[emptyIndex], next[tileIndex]] = [next[tileIndex], next[emptyIndex]];
  return next;
};

export const shufflePuzzle = (
  size: number,
  random: () => number = Math.random,
): number[] => {
  let tiles = solvedPuzzle(size);
  let previousEmpty = -1;
  for (let step = 0; step < size * size * 20; step++) {
    const empty = tiles.indexOf(0);
    const candidates = [
      empty % size > 0 ? empty - 1 : -1,
      empty % size < size - 1 ? empty + 1 : -1,
      empty >= size ? empty - size : -1,
      empty < size * (size - 1) ? empty + size : -1,
    ].filter(index => index >= 0 && index !== previousEmpty);
    const choice = candidates[Math.floor(random() * candidates.length)];
    tiles = moveTile(tiles, size, choice)!;
    previousEmpty = empty;
  }
  if (isSolved(tiles)) {
    tiles = moveTile(tiles, size, tiles.length - 2)!;
  }
  return tiles;
};

export const formatDuration = (durationMs: number): string => {
  const seconds = Math.floor(durationMs / 1000);
  const hundredths = Math.floor((durationMs % 1000) / 10);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}.${String(hundredths).padStart(2, '0')}`;
};
