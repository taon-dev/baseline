import { GameResultModels } from './game-result.models';

export namespace GameResultUtils {
  export function isActive(state: string): state is GameResultModels.GameResultState {
    return state === 'active';
  }
}