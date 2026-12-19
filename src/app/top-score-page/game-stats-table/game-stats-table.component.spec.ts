import { TestBed } from '@angular/core/testing';
import { GameStatsTableComponent } from './game-stats-table.component';

describe('GameStatsTableComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameStatsTableComponent],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(GameStatsTableComponent);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have translation initialized', () => {
    const fixture = TestBed.createComponent(GameStatsTableComponent);

    expect(fixture.componentInstance.t).toBeDefined();
  });
});