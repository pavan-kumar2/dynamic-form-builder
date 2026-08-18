import { JsonPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DynamicFormsComponent } from './components/dynamic-forms.component/dynamic-forms.component';
import { DynamicField } from './models/dynamic-form';
import { DynamicFormService } from './services/dynamic-form.service';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, JsonPipe, DynamicFormsComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private readonly dynamicFormService = inject(DynamicFormService);

  fields: DynamicField[] = [];
  form: FormGroup = new FormGroup({});
  submittedData: Record<string, unknown> | null = null;

  ngOnInit(): void {
    this.dynamicFormService.getFormResponse().subscribe((fields) => {
      this.fields = fields;
      this.form = this.dynamicFormService.buildForm(fields);
      this.updateFieldVisibility();
      this.form.valueChanges.subscribe(() => this.updateFieldVisibility());
    });
  }

  getControl(key: string): FormControl {
    return this.form.get(key) as FormControl;
  }

  isVisible(field: DynamicField): boolean {
    if (!field.visibleWhen) {
      return true;
    }

    const dependentField = this.fields.find((item) => item.id === field.visibleWhen?.questionId);
    const value = dependentField ? this.form.get(dependentField.key)?.value : null;

    return Array.isArray(value)
      ? value.includes(field.visibleWhen.value)
      : value === field.visibleWhen.value;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submittedData = this.form.getRawValue() as Record<string, unknown>;
  }

  reset(): void {
    this.form.reset();
    this.submittedData = null;
    this.updateFieldVisibility();
  }

  private updateFieldVisibility(): void {
    for (const field of this.fields) {
      const control = this.form.get(field.key);
      if (!control || !field.visibleWhen) {
        continue;
      }

      if (this.isVisible(field)) {
        control.enable({ emitEvent: false });
      } else {
        control.disable({ emitEvent: false });
      }
    }
  }
}
