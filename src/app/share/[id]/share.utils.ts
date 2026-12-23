import { notFound } from "next/navigation";
import { QUESTIONS } from "@/app/constants/questions";
import type { SharePageProps } from "./share.types";

/** Resolve the original question or return a 404 for an unknown share ID. */
export const getQuestionTitle = (id: string) => {
  const question = QUESTIONS.find((item) => item.id === id);

  if (!question) {
    notFound();
  }

  return question.query;
};

/** Keep the browser tab title in sync with the visible question. */
export const generateMetadata = ({ params }: SharePageProps) => ({
  title: getQuestionTitle(params.id),
});
