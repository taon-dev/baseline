import type { GameResultEntity } from './game-result.entity';
import { Translation } from '@taon-dev/i18n/src';
import { Taon } from 'taon/src';

const t = Translation.for(Taon.__FILE_RELATIVE_PATH, Taon.LANG_IMPORT_MAP);

export const GameResultDefaultsValues = {
  description: '',
  version: 0,
  id: void 0,
} as Partial<GameResultEntity>;

export enum GameResultErrors {
  INVALID_PASSWORD_EXAMPLE_ERROR = 'INVALID_PASSWORD_EXAMPLE_ERROR',
}

export const GameResultTranslationErorsMap = new Map([
  [GameResultErrors.INVALID_PASSWORD_EXAMPLE_ERROR, t.gettext('Invalid Password')],
]);