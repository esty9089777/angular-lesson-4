import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, Output, EventEmitter } from '@angular/core';
import { Question } from '../quession/question';

@Component({
  selector: 'app-add-question',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-question.html',
  styleUrl: './add-question.scss',
})
export class AddQuestion {
  describe = '';
  answers: string[] = ['', '', ''];
  indexCorrectAnswer = 0;

  @Output() add = new EventEmitter<Question>();

  addQuestion() {
    const q = new Question(
      this.describe,
      this.indexCorrectAnswer,
      this.answers
    );

    this.add.emit(q);

    // ניקוי הטופס
    this.describe = '';
    this.answers = ['', '', ''];
    this.indexCorrectAnswer = 0;
  }
}
