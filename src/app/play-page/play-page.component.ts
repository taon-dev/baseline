import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Translation } from '@taon-dev/i18n/src';
import { Taon } from 'taon/src';

import { PuzzlesPuppiesComponent } from './puzzles-puppies/puzzles-puppies.component';

const t = Translation.for(Taon.__FILE_RELATIVE_PATH, Taon.LANG_IMPORT_MAP);

@Component({
  selector: 'app-play-page',
  templateUrl: './play-page.component.html',
  styleUrls: ['./play-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PuzzlesPuppiesComponent],
})
export class PlayPageComponent {
  t = t.for(this);

  readonly pictureUrls = [
    Taon.asset('/src/assets/images/puppy1.png'),
    Taon.asset('/src/assets/images/puppy2.png'),
    Taon.asset('/src/assets/images/puppy3.png'),
  ];
}
