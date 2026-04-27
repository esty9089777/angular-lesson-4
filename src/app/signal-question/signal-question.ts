import { Component, Input } from '@angular/core';
import { Question } from '../quession/question';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-signal-question',
  imports: [CommonModule, MatListModule],
  templateUrl: './signal-question.html',
  styleUrl: './signal-question.scss',
})
export class SignalQuestion {
  @Input() question!: Question;
}
