import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Question } from '../quession/question';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class QuizService {

  private getUrl = 'https://adi-teacher-api.onrender.com/quizzes?user=esty9089777';
  private postUrl = 'https://adi-teacher-api.onrender.com/quizzes';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Question[]> {
    return this.http.get<Question[]>(this.getUrl);
  }

  add(item: Question): Observable<Question> {
    return this.http.post<Question>(this.postUrl, item);
  }
}