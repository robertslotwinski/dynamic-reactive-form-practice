import { PracticeQuestionBase } from './practice-question-base';

export class PracticeQuestionTextbot extends PracticeQuestionBase<string> {
  override controlType = 'textbox';
}
