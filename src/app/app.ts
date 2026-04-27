import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QuestionList } from './question-list/question-list';
import { AddQuestion } from './add-question/add-question';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [AddQuestion, QuestionList, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-app');
}
