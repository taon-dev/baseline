//#region imports
import { TaonBaseRepository, TaonRepository } from 'taon/src';
import { Raw } from 'taon-typeorm/src';

import { GameResultEntity } from './game-result.entity';
//#endregion

@TaonRepository({
  className: 'GameResultRepository',
})
export class GameResultRepository extends TaonBaseRepository<GameResultEntity> {
  entityClassResolveFn: () => typeof GameResultEntity = () => GameResultEntity;

  /**
   * TODO remove this demo example method
   */
  async countEntitesWithEvenId(): Promise<number> {
    //#region @websqlFunc
    const result = await this.count({
      where: {
        id: Raw(alias => `${alias} % 2 = 0`),
      },
    });
    return result;
    //#endregion
  }
}