import { Component, input } from '@angular/core';
import { PracticeQuestionBase } from '../model/practice-question-base';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-practice-form-question',
  imports: [ReactiveFormsModule],
  templateUrl: './practice-form-question.html',
  styleUrl: './practice-form-question.css',
})
export class PracticeFormQuestion {
  readonly practiceQuestion = input.required<PracticeQuestionBase<string>>();
  readonly practiceForm = input.required<FormGroup>();
  get isValid() {
    return this.practiceForm().controls[this.practiceQuestion().key].valid;
  }
}
