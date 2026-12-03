import type {
  InterviewQuestionCategory,
  InterviewQuestionSlug,
} from "@/data/interview-questions";

export type AnswerBankItem = {
  id: string;
  userId: string;
  questionEn: string;
  questionId: string;
  contentEn: string;
  contentId: string;
  templateSlug: InterviewQuestionSlug | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type AnswerBankTemplate = {
  slug: InterviewQuestionSlug;
  category: InterviewQuestionCategory;
  sortOrder: number;
};
