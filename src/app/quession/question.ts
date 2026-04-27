export class Question {
  private static idCounter = 0;

  id: number;
  describe!: string;
  indexCorrectAnswer!: number;
  answers!: string[];

  constructor(describe: string, indexCorrectAnswer: number, answers: string[]) {
    this.id = Question.idCounter++;
    this.describe = describe;
    this.indexCorrectAnswer = indexCorrectAnswer;
    this.answers = answers;
  }

  checkAnswer(answer: string): boolean {
    return answer === this.answers[this.indexCorrectAnswer];
  }
}
