//#region imports
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Taon, TaonBaseAngularService } from 'taon/src';

import { GameResultProvider } from './game-result.provider';
//#endregion

@Injectable()
export class GameResultConfigService extends TaonBaseAngularService {
  private gameResultProvider = this.inject(GameResultProvider);

  get isEnableOption() {
    return this.gameResultProvider.enabledGameResultOption;
  }

  clone(): Partial<GameResultProvider> {
    const cloned = this.gameResultProvider.clone();
    return cloned;
  }
}