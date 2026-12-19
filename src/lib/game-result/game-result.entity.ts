//#region imports
import {
  CustomColumn,
  Column,
  Taon,
  TaonBaseAbstractEntity,
  TaonEntity,
} from 'taon/src';
import { _ } from 'tnp-core/src';

import { GameResultDefaultsValues } from './game-result.constants';
//#endregion

@TaonEntity<GameResultEntity>({
  className: 'GameResultEntity',
  createTable: true,
  // defaultModelMapping: () => ({
  //   nestedObjectField: ClassField,
  //   nestedArrField: [ClassObjArrField],
  // }),
})
export class GameResultEntity extends TaonBaseAbstractEntity<GameResultEntity> {
  //#region @websql
  @CustomColumn({
    type: 'varchar',
    length: 100,
    default: GameResultDefaultsValues.description,
  })
  //#endregion
  description?: string;
}