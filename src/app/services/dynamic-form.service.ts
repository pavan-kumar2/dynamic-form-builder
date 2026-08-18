import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DynamicField } from '../models/dynamic-form';
import { AbstractControl, FormControl, FormGroup, ValidatorFn, Validators } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class DynamicFormService {

  private http = inject(HttpClient);

  getFormResponse(): Observable<DynamicField[]> {
    return this.http.get<DynamicField[]>('/sample-data.json');
  }

  buildForm(fields: DynamicField[]): FormGroup {
    const controls: Record<string, FormControl> = {};

    for (const field of fields) {
      controls[field.key] = new FormControl(
        this.getDefaultValue(field),
        this.getValidators(field)
      );
    }

    return new FormGroup(controls);
  }

  private getDefaultValue(field: DynamicField): string | number | string[] {
    if (field.type === 'checkbox') {
      return [];
    }

    return '';
  }

  private getValidators(field: DynamicField): ValidatorFn[] {
    const validators: ValidatorFn[] = [];

    if (field.required) {
      if (field.type === 'checkbox') {
        validators.push(
          this.checkboxSelectionValidator(field.minSelection ?? 1)
        );
      } else {
        validators.push(Validators.required);
      }
    }

    if (field.minLength !== undefined) {
      validators.push(
        Validators.minLength(field.minLength)
      );
    }

    if (field.maxLength !== undefined) {
      validators.push(
        Validators.maxLength(field.maxLength)
      );
    }

    if (field.regexPattern) {
      validators.push(
        Validators.pattern(field.regexPattern)
      );
    }

    if (field.type === 'number') {
      if (field.min !== undefined) {
        validators.push(Validators.min(field.min));
      }

      if (field.max !== undefined) {
        validators.push(Validators.max(field.max));
      }
    }

    if (field.type === 'checkbox') {
      if (field.minSelection !== undefined && !field.required) {
        validators.push(
          this.checkboxSelectionValidator(field.minSelection)
        );
      }

      if (field.maxSelection !== undefined) {
        validators.push(
          this.checkboxMaxSelectionValidator(field.maxSelection)
        );
      }
    }

    return validators;
  }

  private checkboxSelectionValidator(
    minSelection: number
  ): ValidatorFn {
    return (control: AbstractControl) => {
      const value = control.value;

      if (!Array.isArray(value)) {
        return {
          minSelection: {
            required: minSelection,
            actual: 0
          }
        };
      }

      if (value.length < minSelection) {
        return {
          minSelection: {
            required: minSelection,
            actual: value.length
          }
        };
      }

      return null;
    };
  }

  private checkboxMaxSelectionValidator(
    maxSelection: number
  ): ValidatorFn {
    return (control: AbstractControl) => {
      const value = control.value;

      if (!Array.isArray(value)) {
        return null;
      }

      if (value.length > maxSelection) {
        return {
          maxSelection: {
            required: maxSelection,
            actual: value.length
          }
        };
      }

      return null;
    };
  }


}
