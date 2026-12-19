//#region imports
import { TaonBaseSubscriberForEntity, TaonSubscriber } from 'taon/src';
import { GameResultEntity } from './game-result.entity';
import { GameResultProvider } from './game-result.provider';
//#endregion

@TaonSubscriber<GameResultSubscriber>({
  className: 'GameResultSubscriber',
  // allowedEvents: ['afterUpdate'],
})
export class GameResultSubscriber extends TaonBaseSubscriberForEntity {
  private readonly gameResultProvider = this.inject(GameResultProvider);
  listenTo(): typeof GameResultEntity {
    return GameResultEntity;
  }
}