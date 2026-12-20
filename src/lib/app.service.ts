import { Injectable, signal, TemplateRef } from '@angular/core';
import { TaonAuthContextEntity } from '@taon-dev/session/src';

@Injectable({ providedIn: 'root' })
export class AppService<ENTITY = TaonAuthContextEntity> {
  public readonly context = signal<ENTITY | null>(null);

  public readonly sessionError = signal(false);

  public readonly adminButtonsTemplate = signal<TemplateRef<any>>(null as any);

  public readonly loginButtonsTemplate = signal<TemplateRef<any>>(null as any);
}
