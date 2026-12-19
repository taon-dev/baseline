import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { GameResultApiService } from '../../lib/game-result/game-result.api.service'; // @browser

import { TopScorePageComponent } from './top-score-page.component'; // @browser

describe('TopScorePageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopScorePageComponent],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(TopScorePageComponent);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have translation initialized', () => {
    const fixture = TestBed.createComponent(TopScorePageComponent);

    expect(fixture.componentInstance.t).toBeDefined();
  });

  it('renders the public leaderboard for guests', () => {
    TestBed.overrideComponent(TopScorePageComponent, {
      set: {
        providers: [
          {
            provide: GameResultApiService,
            useValue: {
              leaderboard: () =>
                of([
                  { displayName: 'Puppy fan', durationMs: 1250, movesCount: 8 },
                ]),
            },
          },
        ],
      },
    });
    const fixture = TestBed.createComponent(TopScorePageComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Puppy fan');
    expect(fixture.nativeElement.textContent).toContain('0:01.25');
    expect(
      fixture.nativeElement.querySelectorAll('game-stats-table h3').length,
    ).toBe(6);
  });
});
