import { Component, computed, inject, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { QuestionBase } from '../model/question-base';
import { DynamicFormQuestion } from '../dynamic-form-question/dynamic-form-question';
import { QuestionControlService } from '../service/question-control.service';

@Component({
  selector: 'app-dynamic-form',
  imports: [ReactiveFormsModule, DynamicFormQuestion],
  providers: [QuestionControlService],
  templateUrl: './dynamic-form.html',
  styleUrl: './dynamic-form.css',
})
export class DynamicForm {
  private readonly qcs = inject(QuestionControlService);

  readonly questions = input<QuestionBase<string>[] | null>([]);
  readonly form = computed<FormGroup>(() =>
    this.qcs.toFormGroup(this.questions() as QuestionBase<string>[]),
  );

  payload = '';

  onSubmit() {
    this.payload = JSON.stringify(this.form().getRawValue());
  }
}
