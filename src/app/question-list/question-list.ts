import { Component, OnInit } from '@angular/core';
import { Question } from '../quession/question';
import { SignalQuestion } from '../signal-question/signal-question';
import { QuizService } from '../services/quiz.service.ts';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-question-list',
  imports: [CommonModule, SignalQuestion],
  templateUrl: './question-list.html',
  styleUrl: './question-list.scss',
})
export class QuestionList implements OnInit {
   questions: Question[] = [];

   constructor(private quizService: QuizService) { }

   ngOnInit(): void {
      this.refresh();
   }

  refresh(): void {
        this.quizService.getAll().subscribe((res) => {
    this.questions = res; // כאן אנחנו מחברים את מה שחזר מהשרת למסך
    console.log("הנתונים שהגיעו:", res); 
  });
  }

  addQuestion(q: Question) {
    this.quizService.add(q).subscribe(() => {
      this.refresh();
    });
  }
}