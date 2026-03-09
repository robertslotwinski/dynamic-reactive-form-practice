import { Component, inject } from '@angular/core';

import { QuestionService } from './service/question.service';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { QuestionBase } from './model/question-base';
import { DynamicForm } from './dynamic-form/dynamic-form';
import { PracticeForm } from './practice-form/practice-form';
import { PracticeQuestion } from './service/practice-question.service';
import { PracticeQuestionBase } from './model/practice-question-base';

@Component({
  selector: 'app-root',
  template: `
    <div style="display:flex; ">
      <div class="form-container">
        <h2>Job Application for Heroes</h2>
        <app-dynamic-form [questions]="questions$ | async" />
      </div>
      <div class="form-container">
        <h2>Practice Dynamic Form</h2>
        <app-practice-form [practiceQuestions]="practiceQuestions$ | async" />
      </div>
    </div>
  `,
  providers: [QuestionService, PracticeQuestion],
  imports: [AsyncPipe, DynamicForm, PracticeForm],
  styleUrl: 'app.css',
})
export class App {
  questions$: Observable<QuestionBase<string>[]> =
    inject(QuestionService).getQuestions();

  practiceQuestions$: Observable<PracticeQuestionBase<string>[]> =
    inject(PracticeQuestion).getPracticeQuestions();
}
