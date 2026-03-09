import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PracticeFormQuestion } from './practice-form-question';

describe('PracticeFormQuestion', () => {
  let component: PracticeFormQuestion;
  let fixture: ComponentFixture<PracticeFormQuestion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PracticeFormQuestion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PracticeFormQuestion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
