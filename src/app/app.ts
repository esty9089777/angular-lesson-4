import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QuestionList } from './question-list/question-list';

@Component({
  selector: 'app-root',
  imports: [QuestionList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-app');
}
