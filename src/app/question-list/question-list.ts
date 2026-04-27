import { Component } from '@angular/core';
import { SignalQuestion } from '../signal-question/signal-question';
import { QuizService } from '../services/quiz.service.ts';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-question-list',
  standalone: true,
  imports: [CommonModule, SignalQuestion, MatCardModule, MatDividerModule],
  templateUrl: './question-list.html',
  styleUrl: './question-list.scss',
})
export class QuestionList {

   constructor(public quizService: QuizService) { }
}