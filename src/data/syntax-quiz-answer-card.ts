import { getSyntaxReturnType, syntaxReference } from './syntax-reference';
import type { SyntaxQuestion, SyntaxOption, Lang } from './syntax-quiz-types';

export interface SyntaxAnswerReferenceRow {
  language: Lang;
  rowIndex: number;
  useCase: string;
  syntax: string;
  example: string;
  returnType: string;
  topicId: string;
  conceptId: string;
}

export interface SyntaxAnswerCard {
  correctAnswer: { text: string; isCode: boolean; why: string };
  referenceRows: SyntaxAnswerReferenceRow[];
  remember: string;
}

export function buildSyntaxAnswerCard(question: SyntaxQuestion): SyntaxAnswerCard {
  const section = syntaxReference.find((candidate) => candidate.id === question.topicId);
  if (!section) {
    throw new Error(`Syntax question ${question.id} refers to missing topic ${question.topicId}.`);
  }
  const concept = section.concepts.find((candidate) => candidate.id === question.conceptId);
  if (!concept) {
    throw new Error(`Syntax question ${question.id} refers to missing concept ${question.conceptId}.`);
  }

  const referenceRows = question.referenceRows.map((reference) => {
    const row = concept.rows[reference.language][reference.rowIndex];
    if (!row) {
      throw new Error(
        `Syntax question ${question.id} refers to missing ${reference.language} row ${reference.rowIndex} in ${question.conceptId}.`,
      );
    }
    return {
      language: reference.language,
      rowIndex: reference.rowIndex,
      useCase: row.useCase,
      syntax: row.syntax,
      example: row.example,
      returnType: getSyntaxReturnType(concept.id, reference.rowIndex, reference.language),
      topicId: section.id,
      conceptId: concept.id,
    };
  });

  const correctOption = question.options.find((option) => option.id === question.correctOptionId);
  const correctAnswer = optionAnswer(correctOption, question.id);

  return { correctAnswer, referenceRows, remember: question.remember };
}

function optionAnswer(option: SyntaxOption | undefined, questionId: string): SyntaxAnswerCard['correctAnswer'] {
  if (!option) {
    throw new Error(`Syntax question ${questionId} does not have a correct answer option.`);
  }
  return { text: option.text, isCode: option.isCode, why: option.why };
}
