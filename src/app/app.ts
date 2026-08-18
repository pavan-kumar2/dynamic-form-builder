import { Component, signal } from '@angular/core';
import { DynamicFormsComponent } from './components/dynamic-forms.component/dynamic-forms.component';

@Component({
  selector: 'app-root',
  imports: [DynamicFormsComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('dynamic-form-builder');
}
