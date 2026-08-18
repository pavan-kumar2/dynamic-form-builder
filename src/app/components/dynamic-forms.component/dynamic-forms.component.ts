import { Component, Input } from '@angular/core';
import { DynamicField } from '../../models/dynamic-form';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-dynamic-forms',
  imports: [ReactiveFormsModule],
  templateUrl: './dynamic-forms.component.html',
  styleUrl: './dynamic-forms.component.scss',
  standalone: true
})
export class DynamicFormsComponent {
  @Input({ required: true })
  field!: DynamicField;

  @Input({ required: true })
  control!: FormControl;

  get isInvalid(): boolean {
    return this.control.invalid &&
      (this.control.dirty || this.control.touched);
  }

  isChecked(value: string): boolean {
    const selectedValues = this.control.value ?? [];

    return selectedValues.includes(value);
  }

  onCheckboxChange(
    value: string,
    event: Event
  ): void {

    const checked = (event.target as HTMLInputElement).checked;

    const currentValues: string[] = this.control.value ?? [];

    let updatedValues: string[];

    if (checked) {
      updatedValues = [
        ...currentValues,
        value
      ];
    } else {
      updatedValues = currentValues.filter(
        item => item !== value
      );
    }

    this.control.setValue(updatedValues);
    this.control.markAsTouched();
    this.control.markAsDirty();
    this.control.updateValueAndValidity();
  }
}
