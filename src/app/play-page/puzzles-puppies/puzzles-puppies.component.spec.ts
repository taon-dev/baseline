import { TestBed } from '@angular/core/testing';
import { PuzzlesPuppiesComponent } from './puzzles-puppies.component';

describe('PuzzlesPuppiesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PuzzlesPuppiesComponent],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(PuzzlesPuppiesComponent);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have translation initialized', () => {
    const fixture = TestBed.createComponent(PuzzlesPuppiesComponent);

    expect(fixture.componentInstance.t).toBeDefined();
  });
});