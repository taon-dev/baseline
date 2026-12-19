import { TaonSessionRepository } from '@taon-dev/session/src';
import {
  Body,
  GET,
  POST,
  Query,
  Taon,
  TaonBaseCrudController,
  TaonController,
} from 'taon/src';

import { topPlayers } from './game-result-ranking';
import { GameResultEntity } from './game-result.entity';
import {
  GameResultRecord,
  GameResultSubmission,
  LeaderboardEntry,
} from './game-result.models';

@TaonController<GameResultController>({
  className: 'GameResultController',
  allowedMethods: ['submit', 'personalRecords', 'leaderboard'],
})
export class GameResultController extends TaonBaseCrudController<GameResultEntity> {
  entityClassResolveFn: () => typeof GameResultEntity = () => GameResultEntity;

  private readonly sessionRepository = this.inject(TaonSessionRepository);

  @POST()
  submit(@Body() input: GameResultSubmission): Taon.Response<GameResultRecord> {
    //#region @websqlFunc
    return async (req, res, { t }) => {
      await this.sessionRepository.throwIfNotAuthenticated({ req, res });
      const playerId = Number(req.userId);
      if (!Number.isSafeInteger(playerId) || playerId <= 0) {
        Taon.error({
          status: 401,
          message: t.gettext('Authentication is required.'),
        });
      }
      if (
        !input ||
        typeof input.gameId !== 'string' ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
          input.gameId,
        ) ||
        !Number.isInteger(input.puzzleSize) ||
        input.puzzleSize < 5 ||
        input.puzzleSize > 10 ||
        typeof input.pictureId !== 'string' ||
        !input.pictureId.trim() ||
        input.pictureId.length > 2048 ||
        !Number.isSafeInteger(input.durationMs) ||
        input.durationMs < 0 ||
        input.durationMs > 2147483647 ||
        !Number.isSafeInteger(input.movesCount) ||
        input.movesCount < 1 ||
        input.movesCount > 2147483647
      ) {
        Taon.error({ status: 400, message: t.gettext('Invalid game result.') });
      }
      const existing = await this.db.findOne({
        where: { gameId: input.gameId },
      });
      if (existing) {
        Taon.error({
          status: 409,
          message: t.gettext('This game has already been submitted.'),
        });
      }
      const result = await this.db.save(
        this.db.create({
          playerId,
          gameId: input.gameId,
          puzzleSize: input.puzzleSize,
          pictureId: input.pictureId,
          durationMs: input.durationMs,
          movesCount: input.movesCount,
        }),
      );
      return this.toRecord(result);
    };
    //#endregion
  }

  @GET()
  personalRecords(): Taon.Response<GameResultRecord[]> {
    //#region @websqlFunc
    return async (req, res, { t }) => {
      await this.sessionRepository.throwIfNotAuthenticated({ req, res });
      const playerId = Number(req.userId);
      if (!Number.isSafeInteger(playerId) || playerId <= 0) {
        Taon.error({
          status: 401,
          message: t.gettext('Authentication is required.'),
        });
      }
      const records: GameResultRecord[] = [];
      for (let puzzleSize = 5; puzzleSize <= 10; puzzleSize++) {
        const results = await this.db.find({
          where: { playerId, puzzleSize },
          order: { durationMs: 'ASC', movesCount: 'ASC', id: 'ASC' },
          take: 5,
        });
        records.push(...results.map(result => this.toRecord(result)));
      }
      return records;
    };
    //#endregion
  }

  @GET()
  leaderboard(@Query('size') size: number): Taon.Response<LeaderboardEntry[]> {
    //#region @websqlFunc
    return async (_req, _res, { t }) => {
      const puzzleSize = Number(size);
      if (!Number.isInteger(puzzleSize) || puzzleSize < 5 || puzzleSize > 10) {
        Taon.error({ status: 400, message: t.gettext('Invalid puzzle size.') });
      }
      const results = await this.db.find({
        where: { puzzleSize },
        relations: { player: true },
        order: { durationMs: 'ASC', movesCount: 'ASC', id: 'ASC' },
      });
      return topPlayers(
        results
          .filter(result => !!result.player)
          .map(result => ({
            playerId: result.playerId,
            displayName:
              result.player.username && !result.player.username.includes('@')
                ? result.player.username
                : t.gettext('Puppy player'),
            durationMs: result.durationMs,
            movesCount: result.movesCount,
          })),
      );
    };
    //#endregion
  }

  private toRecord(result: GameResultEntity): GameResultRecord {
    return {
      gameId: result.gameId,
      puzzleSize: result.puzzleSize,
      pictureId: result.pictureId,
      durationMs: result.durationMs,
      movesCount: result.movesCount,
      createdAt: new Date(result.createdAt).toISOString(),
    };
  }
}
