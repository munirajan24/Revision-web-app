import { mcq, option } from './syntax-quiz-authored';
import { syntaxReference, type SyntaxReferenceLanguage } from './syntax-reference';
import type { SyntaxQuestion } from './syntax-quiz-types';

interface CoverageQuestionSpec {
  topicId: string;
  conceptId: string;
  language: SyntaxReferenceLanguage;
  rowIndex: number;
  number: number;
}

const coverageQuestionSpecs: CoverageQuestionSpec[] = [
  { topicId: 'data-access', conceptId: 'length-and-size', language: 'kotlin', rowIndex: 1, number: 4 },
  { topicId: 'data-access', conceptId: 'length-and-size', language: 'java', rowIndex: 2, number: 5 },
  { topicId: 'data-access', conceptId: 'index-items', language: 'kotlin', rowIndex: 1, number: 5 },
  { topicId: 'data-access', conceptId: 'subranges', language: 'kotlin', rowIndex: 1, number: 5 },
  { topicId: 'data-access', conceptId: 'subranges', language: 'kotlin', rowIndex: 2, number: 6 },
  { topicId: 'data-access', conceptId: 'subranges', language: 'java', rowIndex: 0, number: 4 },
  { topicId: 'collections', conceptId: 'create-collections', language: 'java', rowIndex: 0, number: 5 },
  { topicId: 'collections', conceptId: 'create-collections', language: 'java', rowIndex: 2, number: 6 },
  { topicId: 'collections', conceptId: 'add-remove', language: 'java', rowIndex: 0, number: 5 },
  { topicId: 'collections', conceptId: 'membership', language: 'java', rowIndex: 0, number: 5 },
  { topicId: 'collections', conceptId: 'map-lookup', language: 'java', rowIndex: 1, number: 4 },
  { topicId: 'collections', conceptId: 'transform-collections', language: 'kotlin', rowIndex: 1, number: 4 },
  { topicId: 'collections', conceptId: 'transform-collections', language: 'java', rowIndex: 1, number: 5 },
  { topicId: 'collections', conceptId: 'list-creation', language: 'kotlin', rowIndex: 2, number: 5 },
  { topicId: 'collections', conceptId: 'list-creation', language: 'java', rowIndex: 0, number: 4 },
  { topicId: 'collections', conceptId: 'list-access', language: 'kotlin', rowIndex: 0, number: 4 },
  { topicId: 'collections', conceptId: 'list-access', language: 'java', rowIndex: 2, number: 5 },
  { topicId: 'collections', conceptId: 'list-search', language: 'kotlin', rowIndex: 0, number: 6 },
  { topicId: 'collections', conceptId: 'list-search', language: 'java', rowIndex: 0, number: 4 },
  { topicId: 'collections', conceptId: 'list-search', language: 'java', rowIndex: 2, number: 5 },
  { topicId: 'collections', conceptId: 'list-modify', language: 'kotlin', rowIndex: 0, number: 4 },
  { topicId: 'collections', conceptId: 'list-modify', language: 'kotlin', rowIndex: 2, number: 5 },
  { topicId: 'collections', conceptId: 'list-modify', language: 'java', rowIndex: 0, number: 5 },
  { topicId: 'collections', conceptId: 'list-modify', language: 'java', rowIndex: 1, number: 6 },
  { topicId: 'collections', conceptId: 'list-operations', language: 'kotlin', rowIndex: 0, number: 5 },
  { topicId: 'collections', conceptId: 'list-operations', language: 'kotlin', rowIndex: 2, number: 6 },
  { topicId: 'collections', conceptId: 'list-operations', language: 'java', rowIndex: 0, number: 3 },
  { topicId: 'collections', conceptId: 'list-operations', language: 'java', rowIndex: 1, number: 4 },
  { topicId: 'collections', conceptId: 'list-operations', language: 'java', rowIndex: 2, number: 5 },
  { topicId: 'collections', conceptId: 'set-creation', language: 'java', rowIndex: 1, number: 2 },
  { topicId: 'collections', conceptId: 'set-creation', language: 'java', rowIndex: 2, number: 3 },
  { topicId: 'collections', conceptId: 'set-operations', language: 'kotlin', rowIndex: 1, number: 2 },
  { topicId: 'collections', conceptId: 'set-operations', language: 'kotlin', rowIndex: 2, number: 3 },
  { topicId: 'collections', conceptId: 'set-operations', language: 'java', rowIndex: 1, number: 5 },
  { topicId: 'collections', conceptId: 'set-operations', language: 'java', rowIndex: 2, number: 6 },
  { topicId: 'collections', conceptId: 'set-algebra', language: 'kotlin', rowIndex: 2, number: 5 },
  { topicId: 'collections', conceptId: 'set-algebra', language: 'java', rowIndex: 1, number: 2 },
  { topicId: 'collections', conceptId: 'set-algebra', language: 'java', rowIndex: 2, number: 3 },
  { topicId: 'collections', conceptId: 'map-creation', language: 'kotlin', rowIndex: 1, number: 2 },
  { topicId: 'collections', conceptId: 'map-creation', language: 'kotlin', rowIndex: 2, number: 3 },
  { topicId: 'collections', conceptId: 'map-operations', language: 'kotlin', rowIndex: 0, number: 5 },
  { topicId: 'collections', conceptId: 'map-operations', language: 'kotlin', rowIndex: 1, number: 6 },
  { topicId: 'collections', conceptId: 'map-operations', language: 'kotlin', rowIndex: 2, number: 7 },
  { topicId: 'collections', conceptId: 'map-operations', language: 'java', rowIndex: 2, number: 4 },
  { topicId: 'collections', conceptId: 'map-operations', language: 'java', rowIndex: 3, number: 5 },
  { topicId: 'collections', conceptId: 'map-membership', language: 'java', rowIndex: 0, number: 5 },
  { topicId: 'collections', conceptId: 'map-removal', language: 'java', rowIndex: 0, number: 5 },
  { topicId: 'collections', conceptId: 'map-views', language: 'java', rowIndex: 0, number: 5 },
  { topicId: 'collections', conceptId: 'collection-status', language: 'kotlin', rowIndex: 0, number: 5 },
  { topicId: 'collections', conceptId: 'collection-status', language: 'kotlin', rowIndex: 2, number: 6 },
  { topicId: 'collections', conceptId: 'collection-status', language: 'java', rowIndex: 2, number: 4 },
  { topicId: 'everyday-syntax', conceptId: 'higher-order-functions', language: 'java', rowIndex: 1, number: 5 },
  { topicId: 'everyday-syntax', conceptId: 'null-handling', language: 'kotlin', rowIndex: 1, number: 4 },
  { topicId: 'everyday-syntax', conceptId: 'conversions', language: 'java', rowIndex: 1, number: 5 },
  { topicId: 'strings', conceptId: 'string-search', language: 'java', rowIndex: 0, number: 5 },
  { topicId: 'strings', conceptId: 'string-empty-blank', language: 'kotlin', rowIndex: 0, number: 4 },
];

export const coverageSyntaxQuestions: SyntaxQuestion[] = coverageQuestionSpecs.map(createCoverageQuestion);

function createCoverageQuestion(spec: CoverageQuestionSpec): SyntaxQuestion {
  const section = syntaxReference.find((candidate) => candidate.id === spec.topicId);
  const concept = section?.concepts.find((candidate) => candidate.id === spec.conceptId);
  const row = concept?.rows[spec.language][spec.rowIndex];
  if (!section || !concept || !row) {
    throw new Error(`Missing syntax reference row ${spec.topicId}/${spec.conceptId}/${spec.language}/${spec.rowIndex}.`);
  }

  const task = getTaskDescription(row.useCase);
  const distractors = getDistractors(section, concept, spec, row.syntax, task);
  const otherLanguage = spec.language === 'kotlin' ? 'java' : 'kotlin';
  const languageName = spec.language === 'kotlin' ? 'Kotlin' : 'Java';
  const otherLanguageName = otherLanguage === 'kotlin' ? 'Kotlin' : 'Java';
  const identicalLanguageSyntax = concept.rows[otherLanguage][spec.rowIndex]?.syntax === row.syntax;

  return mcq(spec.topicId, spec.conceptId, spec.language, spec.number, {
    type: 'chooseTool',
    difficulty: 'medium',
    importance: 2,
    stem: `In ${languageName}, how do you ${task}?`,
    options: [
      option(
        'a',
        row.syntax,
        'correct',
        `Use this form to ${task}. Example: ${row.example}`,
        [spec.language],
      ),
      ...distractors.map((distractor, index) => option(
        (['b', 'c', 'd'] as const)[index],
        distractor.syntax,
        identicalLanguageSyntax && index === 1
          ? 'semanticTrap'
          : isOtherLanguageOnly(distractor.syntax, spec.language)
          ? 'otherLanguageTwin'
          : index === 1 ? 'wrongReceiver' : 'nearMiss',
        isOtherLanguageOnly(distractor.syntax, spec.language)
          ? `${otherLanguageName} uses this form; ${languageName} uses ${row.syntax} for this task.`
          : `This is for ${distractor.useCase.toLowerCase()}, not ${task}.`,
        isOtherLanguageOnly(distractor.syntax, spec.language) ? [otherLanguage] : [],
      )),
    ] as SyntaxQuestion['options'],
    correctOptionId: 'a',
    remember: `Remember: ${row.useCase} uses ${row.syntax}. Example: ${row.example}`,
    referenceRows: [{ language: spec.language, rowIndex: spec.rowIndex }],
  });
}

function getDistractors(
  section: (typeof syntaxReference)[number],
  concept: (typeof syntaxReference)[number]['concepts'][number],
  spec: CoverageQuestionSpec,
  correctSyntax: string,
  task: string,
): { syntax: string; language: SyntaxReferenceLanguage; useCase: string }[] {
  const otherLanguage = spec.language === 'kotlin' ? 'java' : 'kotlin';
  const rows: { syntax: string; language: SyntaxReferenceLanguage; useCase: string }[] = [];
  concept.rows[otherLanguage].forEach((row) => rows.push({ ...row, language: otherLanguage }));
  concept.rows[spec.language].forEach((row) => rows.push({ ...row, language: spec.language }));
  section.concepts.forEach((candidate) => {
    candidate.rows[spec.language].forEach((row) => rows.push({ ...row, language: spec.language }));
    candidate.rows[otherLanguage].forEach((row) => rows.push({ ...row, language: otherLanguage }));
  });
  const uniqueDistractors = new Map<string, { syntax: string; language: SyntaxReferenceLanguage; useCase: string }>();
  rows.forEach((row) => {
    if (row.syntax === correctSyntax || row.syntax.length > 60 || uniqueDistractors.has(row.syntax)) return;
    uniqueDistractors.set(row.syntax, row);
  });
  const distractors: { syntax: string; language: SyntaxReferenceLanguage; useCase: string }[] = [];
  for (const candidate of uniqueDistractors.values()) {
    const overlapsAnswer = [correctSyntax, ...distractors.map(({ syntax }) => syntax)]
      .some((answer) => containsStandaloneAnswer(candidate.syntax, answer) || containsStandaloneAnswer(answer, candidate.syntax));
    if (overlapsAnswer) continue;
    distractors.push(candidate);
    if (distractors.length === 3) break;
  }
  if (distractors.length !== 3) {
    throw new Error(`Expected three distractors for ${spec.topicId}/${spec.conceptId}/${spec.language}/${spec.rowIndex} (${task}).`);
  }
  return distractors;
}

function containsStandaloneAnswer(text: string, answer: string): boolean {
  const escapedAnswer = answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(?:^|\\s)${escapedAnswer}(?:$|\\s)`).test(text);
}

function isOtherLanguageOnly(syntax: string, language: SyntaxReferenceLanguage): boolean {
  const otherLanguage = language === 'kotlin' ? 'java' : 'kotlin';
  const existsInTargetLanguage = syntaxReference.some((section) => (
    section.concepts.some((concept) => concept.rows[language].some((row) => row.syntax === syntax))
  ));
  if (existsInTargetLanguage) return false;
  return syntaxReference.some((section) => (
    section.concepts.some((concept) => concept.rows[otherLanguage].some((row) => row.syntax === syntax))
  ));
}

function getTaskDescription(useCase: string): string {
  const descriptions: Record<string, string> = {
    Array: "read an Array's size",
    'List, Set, or Map': 'read a collection size',
    'Array or List item': 'get an item by index',
    'Array item': 'get an Array item by index',
    'List range': 'get a List range',
    'Array range': 'copy an Array range',
    'String range': 'get a String range',
    'Unmodifiable List': 'create an unmodifiable List',
    'Set or Map': 'create an unmodifiable Set or Map',
    'Add to collection': 'add an item to a collection',
    'List or Set value': 'check whether a value exists in a List or Set',
    'Update map': 'update a value in a Map',
    'Transform values': 'transform collection values',
    'Empty mutable List': 'create an empty mutable List',
    'Read by index': 'read a List item by index',
    'Replace at index': 'replace a List item by index',
    'Check for a value': 'check whether a List contains a value',
    'Find value index': 'find the index of a value',
    'Add to end': 'append an item to a List',
    'Insert at index': 'insert an item at a List index',
    'Filter items': 'filter items from a List',
    'Remove duplicates': 'remove duplicate List values',
    'Mutable Set': 'create a mutable Set',
    'Empty HashSet': 'create an empty HashSet',
    'Add to Set': 'add a value to a Set',
    'Remove from Set': 'remove a value from a Set',
    Difference: 'return values in the first Set but not the second',
    'Intersection in first Set': 'keep only shared values in the first Set',
    'Difference from first Set': 'remove values found in the second Set',
    'Mutable Map': 'create a mutable Map',
    HashMap: 'create a HashMap',
    'Read value': 'read a value from a Map',
    'Read with a default': 'read a Map value with a default',
    'Insert or replace': 'insert or replace a Map value',
    'Insert only if absent': 'insert a Map value only when its key is absent',
    'Check for a key': 'check whether a Map contains a key',
    'Remove by key': 'remove a Map entry by key',
    Keys: 'get the keys of a Map',
    'Check empty': 'check whether a collection is empty',
    'Clear mutable collection': 'clear a mutable collection',
    'Pass a lambda argument': 'pass a lambda as an argument',
    'Fallback value': 'provide a fallback for a null value',
    'Number to String': 'convert a number to a String',
    'Contains text': 'check whether a String contains text',
    Empty: 'check whether a String is empty',
  };
  return descriptions[useCase] ?? useCase.toLowerCase();
}
