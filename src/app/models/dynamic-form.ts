export type FieldType =
    | 'text'
    | 'number'
    | 'dropdown'
    | 'radio'
    | 'checkbox'
    | 'textarea';

export interface FieldOption {
    label: string;
    value: string;
}

export interface VisibleWhen {
    questionId: number;
    value: string;
}

export interface DynamicField {
    id: number;
    type: FieldType;
    label: string;
    key: string;
    placeholder?: string;

    required?: boolean;

    minLength?: number;
    maxLength?: number;

    regexPattern?: string;

    min?: number;
    max?: number;

    minSelection?: number;
    maxSelection?: number;

    options?: FieldOption[];

    visibleWhen?: VisibleWhen;
}