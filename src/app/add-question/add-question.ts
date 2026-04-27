import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, Output, EventEmitter } from '@angular/core';
import { Question } from '../quession/question';
import { QuizService } from '../services/quiz.service.ts';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-add-question',
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  templateUrl: './add-question.html',
  styleUrl: './add-question.scss',
})
export class AddQuestion {
  describe = '';
  answers: string[] = ['', '', ''];
  indexCorrectAnswer = 0;

  @Output() add = new EventEmitter<Question>();

  constructor(private quizService: QuizService) { }

  
  addQuestion() {
    const q = {
      question: this.describe,
      answers: this.answers,
      indexCorrectAnswer: Number(this.indexCorrectAnswer),
      correctAnswer: Number(this.indexCorrectAnswer)
    };

    this.quizService.add(q);

    this.describe = '';
    this.answers = ['', '', ''];
    this.indexCorrectAnswer = 0;
  }
  trackByFn(index: number, item: any) {
  return index; 
}
}
