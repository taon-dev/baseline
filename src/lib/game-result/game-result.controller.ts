//#region imports
import {
  Taon,
  ClassHelpers,
  TaonController,
  TaonBaseCrudController,
  Query,
  GET,
} from 'taon/src';
import { _ } from 'tnp-core/src';

import { GameResultEntity } from './game-result.entity';
import { GameResultRepository } from './game-result.repository';
import { Translation } from '@taon-dev/i18n/src';
//#endregion

const t = Translation.for(Taon.__FILE_RELATIVE_PATH, Taon.LANG_IMPORT_MAP);

@TaonController<GameResultController>({
  className: 'GameResultController',
  // allowedMethods: []
})
export class GameResultController extends TaonBaseCrudController<
  GameResultEntity,
  {
    /* file upload query params type */
  },
  GameResultController
> {
  t = t;
  entityClassResolveFn: () => typeof GameResultEntity = () => GameResultEntity;

  private readonly gameResultRepository = this.inject(GameResultRepository);

  //#region methods / hello world
  /**
   * TODO remove this demo example method
   */
  @GET()
  helloWord(@Query('yourName') yourName: string): Taon.Response<string> {
    //#region @websqlFunc
    return async (req, res) => {
      const numOfEntities = await this.db.count();
      const numberOfEvenEntities =
        await this.gameResultRepository.countEntitesWithEvenId();
      return `Hello ${yourName || 'world'} from ${ClassHelpers.getName(GameResultController)}
      controller..  ${numOfEntities} entites in db..
      ${numberOfEvenEntities} entites with even ids (2,4,6,8 etc.)
      `;
    };
    //#endregion
  }
  //#endregion

  //#region methods / get all entities
  @GET()
  getEntities(): Taon.Response<GameResultEntity[]> {
    //#region @backendFunc
    return async (req, res) => {
      // @ts-ignore
      return this.deploymentsRepository.find();
    };
    //#endregion
  }
  //#endregion
}