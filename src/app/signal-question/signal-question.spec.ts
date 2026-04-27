import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalQuestion } from './signal-question';

describe('SignalQuestion', () => {
  let component: SignalQuestion;
  let fixture: ComponentFixture<SignalQuestion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalQuestion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalQuestion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
