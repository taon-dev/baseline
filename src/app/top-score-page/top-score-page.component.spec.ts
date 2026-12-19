import { TestBed } from '@angular/core/testing';
import { TopScorePageComponent } from './top-score-page.component';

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
});