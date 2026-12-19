//#region imports
import { Taon, TaonBaseClass, TaonBaseProvider, TaonProvider } from 'taon/src';
import { _ } from 'tnp-core/src';
//#endregion

export class TaonGameResultConfig extends TaonBaseClass {
  declare name: string;
}

@TaonProvider({
  className: 'GameResultProvider',
})
export class GameResultProvider extends TaonBaseProvider {
  enabledGameResultOption: boolean = true;
  config = new TaonGameResultConfig();
  clone() {
    return {
      enabledGameResultOption: this.enabledGameResultOption,
      config: this.config.clone(),
    };
  }
}