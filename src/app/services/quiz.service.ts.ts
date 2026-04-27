import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Question } from '../quession/question';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class QuizService {

  private url = 'https://adi-teacher-api.onrender.com/quizzes?user=EstySegal';

  private _questions: Question[] = [];

  public get questions(): Question[] {
    return this._questions;
  }

  constructor(private http: HttpClient) { 
    this.getAllFromServer();
  }

  private getAllFromServer(): void {
    this.http.get<Question[]>(this.url).subscribe(data => this._questions = data);
  }


add(newQ: any) {
    this.http.post<Question>(this.url, newQ).subscribe(res => {
      this._questions.push(res);
    });
  }
}