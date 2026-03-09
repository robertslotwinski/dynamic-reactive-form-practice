import { PracticeQuestionBase } from './practice-question-base';

export class PracticeQuestionDropdown extends PracticeQuestionBase<string> {
  override controlType = 'dropdown';
}
