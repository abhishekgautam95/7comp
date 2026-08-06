export type Difficulty = 'Easy' | 'Medium' | 'Challenging';

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  difficulty: Difficulty;
  explanation: string;
}
