import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { DynamicField } from '../models/dynamic-form';

@Injectable({
  providedIn: 'root',
})
export class DynamicFormService {

  private http = inject(HttpClient)

  getFormResponse(): Observable<DynamicField[]> {
    return this.http.get<DynamicField[]>('/sample-data.json')
  }


}
