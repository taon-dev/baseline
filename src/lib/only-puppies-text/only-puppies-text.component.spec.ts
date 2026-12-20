import { TestBed } from '@angular/core/testing';
import { OnlyPuppiesTextComponent } from './only-puppies-text.component';

describe('OnlyPuppiesTextComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnlyPuppiesTextComponent],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(OnlyPuppiesTextComponent);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have translation initialized', () => {
    const fixture = TestBed.createComponent(OnlyPuppiesTextComponent);

    expect(fixture.componentInstance.t).toBeDefined();
  });
});