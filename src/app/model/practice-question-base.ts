export class PracticeQuestionBase<T> {
  value: T | undefined;
  key: string;
  label: string;
  required: boolean;
  order: number;
  controlType: string;
  type: string;
  options: { key: string; value: string }[];

  constructor({
    value,
    key = '',
    label = '',
    required = false,
    order = 1,
    controlType = '',
    type = '',
    options = [],
  }: {
    value?: T;
    key?: string;
    label?: string;
    required?: boolean;
    order?: number;
    controlType?: string;
    type?: string;
    options?: { key: string; value: string }[];
  }) {
    this.value = value;
    this.key = key;
    this.label = label;
    this.required = required;
    this.order = order;
    this.controlType = controlType;
    this.type = type;
    this.options = options;
  }
}
