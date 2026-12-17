// Question schema for ESAT practice. Maths uses $...$ (inline) and $$...$$ (display) for KaTeX.
export type EsatModule = "Maths 1" | "Maths 2" | "Physics";

export type Difficulty = "foundation" | "core" | "stretch";

export interface Question {
  id: string;
  module: EsatModule;
  difficulty: Difficulty;
  prompt: string;
  options: string[];
  // Zero-based index into options.
  correctOption: number;
  // Worked solution shown after answering.
  explanation: string;
}

export interface InterviewPrompt {
  id: string;
  topic: string;
  prompt: string;
  // Steps to say aloud, in order.
  framework: string[];
  // Plain text model answer, no maths markup.
  modelAnswer: string;
}
