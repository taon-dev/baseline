import { TaonBaseMigration, TaonMigration } from 'taon/src';
import {
  QueryRunner,
  Table,
  TableForeignKey,
  TableIndex,
} from 'taon-typeorm/src';

@TaonMigration({ className: 'BaselineContext_1797720000000_game_results' })
export class BaselineContext_1797720000000_game_results extends TaonBaseMigration {
  async up(queryRunner: QueryRunner): Promise<void> {
    //#region @websqlFunc
    if (await queryRunner.hasTable('GameResultEntity')) {
      if (await queryRunner.hasColumn('GameResultEntity', 'gameId')) return;
      if (await queryRunner.hasTable('GameResultEntity_legacy')) {
        throw new Error(
          'Cannot preserve the existing GameResultEntity: legacy table already exists',
        );
      }
      await queryRunner.renameTable(
        'GameResultEntity',
        'GameResultEntity_legacy',
      );
    }
    await queryRunner.createTable(
      new Table({
        name: 'GameResultEntity',
        columns: [
          {
            name: 'id',
            type: 'integer',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          { name: 'version', type: 'integer', default: 1 },
          { name: 'playerId', type: 'integer' },
          { name: 'gameId', type: 'varchar', length: '36' },
          { name: 'puzzleSize', type: 'integer' },
          { name: 'pictureId', type: 'varchar', length: '2048' },
          { name: 'durationMs', type: 'integer' },
          { name: 'movesCount', type: 'integer' },
          { name: 'createdAt', type: 'datetime', default: 'CURRENT_TIMESTAMP' },
        ],
        foreignKeys: [
          new TableForeignKey({
            columnNames: ['playerId'],
            referencedTableName: 'TaonSessionUserEntity',
            referencedColumnNames: ['id'],
            onDelete: 'CASCADE',
          }),
        ],
        indices: [
          new TableIndex({
            name: 'IDX_game_result_game',
            columnNames: ['gameId'],
            isUnique: true,
          }),
          new TableIndex({
            name: 'IDX_game_result_leaderboard',
            columnNames: ['puzzleSize', 'durationMs', 'movesCount'],
          }),
          new TableIndex({
            name: 'IDX_game_result_personal',
            columnNames: ['playerId', 'puzzleSize', 'durationMs'],
          }),
        ],
      }),
    );
    //#endregion
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    //#region @websqlFunc
    await queryRunner.dropTable('GameResultEntity', true);
    if (await queryRunner.hasTable('GameResultEntity_legacy')) {
      await queryRunner.renameTable(
        'GameResultEntity_legacy',
        'GameResultEntity',
      );
    }
    //#endregion
  }
}
