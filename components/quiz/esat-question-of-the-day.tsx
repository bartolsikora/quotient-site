import { connection } from "next/server";
import { QuizCard } from "@/components/quiz/quiz-card";
import { esatQuestions } from "@/content/questions";
import { renderQuestion } from "@/lib/render-question";
import { questionOfTheDay } from "@/lib/quiz";

// Reads the request date, so it sits inside a Suspense boundary on the page.
export async function EsatQuestionOfTheDay() {
  await connection();
  const question = questionOfTheDay(esatQuestions);
  if (!question) return null;
  return <QuizCard question={renderQuestion(question)} />;
}
