/** Supported language tags used by authored Syntax Drill questions. */
export type Lang = 'kotlin' | 'java';

/** Question formats used by the hand-authored Syntax Drill bank. */
export type SyntaxQuestionType = 'predict' | 'spotBug' | 'chooseTool' | 'translate';
export type SyntaxImportance = 1 | 2 | 3;

/** Describes why an MCQ option is correct or a plausible distractor. */
export type OptionRole =
  | 'correct'
  | 'otherLanguageTwin'
  | 'wrongReceiver'
  | 'nearMiss'
  | 'semanticTrap';

/** A single answer choice and its language validity and explanation. */
export interface SyntaxOption {
  id: 'a' | 'b' | 'c' | 'd';
  text: string;
  isCode: boolean;
  role: OptionRole;
  validIn?: Lang[];
  why: string;
}

/** A short code sample included in a question stem. */
export interface SyntaxSnippet {
  language: Lang;
  code: string;
}

/** Shared metadata for an authored Syntax Drill question. */
export interface SyntaxQuestionBase {
  id: string;
  type: SyntaxQuestionType;
  conceptId: string;
  topicId: string;
  asked: Lang | 'both';
  difficulty: 'easy' | 'medium' | 'tricky';
  importance: SyntaxImportance;
  stem: string;
  snippet?: SyntaxSnippet;
  trap?: boolean;
  remember: string;
  referenceRows: { language: Lang; rowIndex: number }[];
}

/** An authored multiple-choice question. */
export interface SyntaxMcq extends SyntaxQuestionBase {
  type: 'predict' | 'spotBug' | 'chooseTool' | 'translate';
  options: [SyntaxOption, SyntaxOption, SyntaxOption, SyntaxOption];
  correctOptionId: SyntaxOption['id'];
  style?: 'idiomatic';
}

/** A complete authored Syntax Drill question. */
export type SyntaxQuestion = SyntaxMcq;
