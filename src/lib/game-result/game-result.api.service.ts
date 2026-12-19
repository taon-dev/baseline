//#region imports
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Taon, TaonBaseAngularService } from 'taon/src';

import type { GameResultEntity } from './game-result.entity';
import { GameResultController } from './game-result.controller';
//#endregion

@Injectable()
export class GameResultApiService extends TaonBaseAngularService {
  /**
   * don't use controller directly - always create
   * function or getter in api service
   */
  private readonly gameResultController = this.inject(GameResultController);

  public get crudController(): GameResultController {
    return this.gameResultController;
  }

  public get allMyEntities$(): Observable<GameResultEntity[]> {
    return this.gameResultController.getAll().request!().observable.pipe(
      map(res => res.body?.json),
    );
  }

  public helloWorld(user: string): Observable<string> {
    return this.gameResultController.helloWord(user).request!().observable.pipe(
      map(res => res.responseText as string),
    );
  }
}