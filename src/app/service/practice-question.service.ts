import { Injectable } from '@angular/core';
import { PracticeQuestionBase } from '../model/practice-question-base';
import { PracticeQuestionTextbot } from '../model/practice-question-textbox';
import { of } from 'rxjs';

@Injectable()
export class PracticeQuestion {
  getPracticeQuestions() {
    const practiceQuestions: PracticeQuestionBase<string>[] = [
      new PracticeQuestionTextbot({
        key: 'firstName',
        label: 'First Name',
        value: 'Robciu',
        required: true,
        order: 1,
      }),
      new PracticeQuestionTextbot({
        key: 'lastName',
        label: 'Last Name',
        value: 'Slotki',
        required: true,
        order: 2,
      }),
      new PracticeQuestionTextbot({
        key: 'email',
        label: 'Email',
        value: 'robciu@gmail.com',
        required: false,
        order: 3,
      }),
      new PracticeQuestionTextbot({
        key: 'password',
        label: 'Password',
        value: '',
        required: true,
        order: 4,
        type: 'password',
      }),
    ];
    return of(practiceQuestions.sort((a, b) => a.order - b.order));
  }
}
