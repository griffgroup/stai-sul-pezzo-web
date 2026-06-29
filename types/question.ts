export type Subject =
  | "matematica"
  | "italiano"
  | "scienze"
  | "geografia"
  | "logica"
  | "cultura"
  | "inglese";

export interface Question {
  id: string;

  subject: Subject;

  topic: string;

  subtopic?: string;

  difficulty: 1 | 2 | 3 | 4 | 5;

  question: string;

  answers: string[];

  correct: number;

  explanation: string;

  memoryTip?: string;

  source?: string;
}