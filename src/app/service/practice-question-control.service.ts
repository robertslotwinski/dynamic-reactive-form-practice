import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PracticeQuestionBase } from '../model/practice-question-base';
import { PracticeQuestion } from './practice-question.service';
import { Injectable } from '@angular/core';

@Injectable()
export class PracticeQuestionControl {
  toPracticeFormGroup(practiceQuestions: PracticeQuestionBase<string>[]) {
    const practiceGroup: any = {};

    practiceQuestions.forEach((practiceQuestion) => {
      practiceGroup[practiceQuestion.key] = practiceQuestion.required
        ? new FormControl(practiceQuestion.value || '', Validators.required)
        : new FormControl(practiceQuestion.value || '');
    });
    return new FormGroup(practiceGroup);
  }
}
