export class Question {
  private static idCounter = 0;

  id: number;
  question!: string;
  correctAnswer!: number;
  answers!: string[];

  constructor(question: string, correctAnswer: number, answers: string[]) {
    this.id = Question.idCounter++;
    this.question = question;
    this.correctAnswer = correctAnswer;
    this.answers = answers;
  }

  checkAnswer(answer: string): boolean {
    return answer === this.answers[this.correctAnswer];
  }
}
