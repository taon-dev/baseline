import { DataSource } from 'taon-typeorm/src';

import { BaselineContext_1797720000000_game_results } from './1797720000000_game_results';

describe('game result migration', () => {
  it('preserves the legacy table and enforces unique game identifiers', async () => {
    const database = new DataSource({ type: 'sqljs', entities: [] });
    await database.initialize();
    const runner = database.createQueryRunner();
    try {
      await runner.query(
        'CREATE TABLE "TaonSessionUserEntity" ("id" integer PRIMARY KEY)',
      );
      await runner.query(
        'INSERT INTO "TaonSessionUserEntity" ("id") VALUES (1)',
      );
      await runner.query(
        'CREATE TABLE "GameResultEntity" ("id" integer PRIMARY KEY, "description" varchar)',
      );
      await runner.query(
        `INSERT INTO "GameResultEntity" ("id", "description") VALUES (1, 'legacy')`,
      );
      const migration = Object.create(
        BaselineContext_1797720000000_game_results.prototype,
      ) as BaselineContext_1797720000000_game_results;
      await migration.up(runner);
      expect(await runner.hasColumn('GameResultEntity', 'gameId')).toBe(true);
      expect(
        await runner.query('SELECT description FROM "GameResultEntity_legacy"'),
      ).toEqual([{ description: 'legacy' }]);
      const insert = `INSERT INTO "GameResultEntity" ("playerId", "gameId", "puzzleSize", "pictureId", "durationMs", "movesCount") VALUES (1, 'same-game', 5, 'puppy', 1000, 3)`;
      await runner.query(insert);
      await expect(runner.query(insert)).rejects.toThrow();
      await migration.down(runner);
      expect(
        await runner.query('SELECT description FROM "GameResultEntity"'),
      ).toEqual([{ description: 'legacy' }]);
    } finally {
      await runner.release();
      await database.destroy();
    }
  });
});
