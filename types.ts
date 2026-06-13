export type University = 'UEM' | 'UP' | 'UniRovuma' | 'Geral';

export type Discipline = 'Matemática' | 'Física' | 'Química' | 'Português' | 'Inglês';

export interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
  hint?: string;
  subject: Discipline;
  university: University;
  year?: number;
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
}

export interface QuizAttempt {
  id: string;
  university: University;
  subject: Discipline;
  score: number; // percentage (e.g. 85)
  totalQuestions: number;
  correctCount: number;
  timeSpentSeconds: number;
  date: string;
  isAiGenerated: boolean;
}

export interface StudyMetrics {
  currentStreak: number;
  lastStudyDate?: string;
  totalQuestionsAnswered: number;
  correctAnswersCount: number;
  subjectStats: Record<Discipline, { answered: number; correct: number }>;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  subjectContext?: Discipline;
}
