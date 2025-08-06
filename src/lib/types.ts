export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
  subject: string;
};

export type Quiz = {
  questions: QuizQuestion[];
};
