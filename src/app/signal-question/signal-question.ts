import { Component, Input } from '@angular/core';
import { Question } from '../quession/question';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signal-question',
  imports: [CommonModule],
  templateUrl: './signal-question.html',
  styleUrl: './signal-question.scss',
})
export class SignalQuestion {
  @Input() question!: Question;
}
