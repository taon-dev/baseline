//#region imports
import { createContext, TaonBaseContext } from 'taon/src';

import { GameResultEntity } from './game-result.entity';
import { GameResultController } from './game-result.controller';
import { GameResultRepository } from './game-result.repository';
// import { GameResultKvRepository } from './game-result.kv.repository';
import { GameResultProvider } from './game-result.provider';
// import { GameResultMiddleware } from './game-result.middleware';
// import { GameResultSubscriber } from './game-result.subscriber';
//#endregion

export const GameResultAbstractContext = createContext(() => ({
  contextName: 'GameResultAbstractContext',
  abstract: true,
  contexts: { TaonBaseContext },
  entities: { GameResultEntity },
  controllers: { GameResultController },
  repositories: {
    // GameResultKvRepository
    GameResultRepository,
  },
  providers: { GameResultProvider },
  // middlewares: { GameResultMiddleware },
  // subscribers: { GameResultSubscriber },
}));