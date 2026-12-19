//#region imports
import {
  TaonBaseRepository,
  TaonBaseKvRepository,
  TaonRepository,
} from 'taon/src';

import { GameResultEntity } from './game-result.entity';
//#endregion

@TaonRepository({
  className: 'GameResultKvRepository',
})
export class GameResultKvRepository extends TaonBaseKvRepository<{
  usersToNotify: GameResultEntity[];
}> {
  async notifyUsers(users: GameResultEntity[]) {
    this.set('usersToNotify', users);
  }
}