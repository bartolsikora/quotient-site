import { maths1 } from "./maths1";
import { maths2 } from "./maths2";
import { physics } from "./physics";

export { interviewCategories, interviewQuestions } from "./interview";
export type { Question, InterviewQuestion, InterviewCategory, EsatModule, Difficulty } from "./types";

// All ESAT practice questions, in a fixed order.
export const esatQuestions = [...maths1, ...maths2, ...physics];
