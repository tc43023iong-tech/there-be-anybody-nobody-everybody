export type Tab = 'grammar' | 'quiz';

export enum ImageSize {
  SIZE_1K = '1K',
  SIZE_2K = '2K',
  SIZE_4K = '4K',
}

export interface QuizQuestion {
  id: number;
  question: string;
  questionZh: string; // Chinese translation
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface GrammarExample {
  id: string;
  type: 'singular' | 'plural';
  question: string;
  answerYes: string;
  answerNo: string;
  icon: string;
}