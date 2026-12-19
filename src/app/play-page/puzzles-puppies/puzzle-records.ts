import { isPuzzleSize } from './puzzle-game';

export type PuzzleRecord = {
  gameId: string;
  puzzleSize: number;
  pictureId: string;
  durationMs: number;
  movesCount: number;
  createdAt: string;
};

const storageKey = 'only-puppies-results-v1';

export const compareRecords = (a: PuzzleRecord, b: PuzzleRecord): number =>
  a.durationMs - b.durationMs || a.movesCount - b.movesCount;

export const readRecords = (storage: Storage): PuzzleRecord[] => {
  const stored = storage.getItem(storageKey);
  if (!stored) {
    return [];
  }
  const records: unknown = JSON.parse(stored);
  if (!Array.isArray(records)) {
    throw new Error('Invalid saved puzzle records');
  }
  return records.filter(
    (record): record is PuzzleRecord =>
      typeof record === 'object' &&
      record !== null &&
      typeof record.gameId === 'string' &&
      isPuzzleSize(record.puzzleSize) &&
      typeof record.pictureId === 'string' &&
      Number.isSafeInteger(record.durationMs) &&
      record.durationMs >= 0 &&
      Number.isSafeInteger(record.movesCount) &&
      record.movesCount > 0 &&
      typeof record.createdAt === 'string' &&
      !Number.isNaN(Date.parse(record.createdAt)),
  );
};

export const saveRecord = (storage: Storage, record: PuzzleRecord): void => {
  const records = readRecords(storage).filter(
    item => item.gameId !== record.gameId,
  );
  records.push(record);
  const best = records
    .filter(item => item.puzzleSize === record.puzzleSize)
    .sort(compareRecords)
    .slice(0, 5);
  storage.setItem(
    storageKey,
    JSON.stringify([
      ...records.filter(item => item.puzzleSize !== record.puzzleSize),
      ...best,
    ]),
  );
};
