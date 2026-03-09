import { PracticeFormQuestion } from './../practice-form-question/practice-form-question';
import { Component, computed, inject, input } from '@angular/core';
import { PracticeQuestionControl } from '../service/practice-question-control.service';
import { PracticeQuestionBase } from '../model/practice-question-base';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-practice-form',
  imports: [ReactiveFormsModule, PracticeFormQuestion],
  providers: [PracticeQuestionControl],
  templateUrl: './practice-form.html',
  styleUrl: './practice-form.css',
})
export class PracticeForm {
  private readonly practiceQCS = inject(PracticeQuestionControl);

  readonly practiceQuestions = input<PracticeQuestionBase<string>[] | null>([]);
  readonly practiceForm = computed<FormGroup>(() =>
    this.practiceQCS.toPracticeFormGroup(
      this.practiceQuestions() as PracticeQuestionBase<string>[],
    ),
  );

  practicePayload = '';

  onPracticeSubmit() {
    this.practicePayload = JSON.stringify(this.practiceForm().getRawValue());
  }
}
