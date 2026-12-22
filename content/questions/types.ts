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

// Section headings from the interview question sheet.
export type InterviewCategory = "Maths" | "Motion" | "Electricity" | "Statics" | "Energy";

export interface InterviewQuestion {
  id: string;
  category: InterviewCategory;
  // Maths uses $...$ and $$...$$, as for ESAT questions.
  prompt: string;
  // Embed URL of Bartol's solution video. A placeholder tile shows until it is set.
  videoUrl?: string;
}
