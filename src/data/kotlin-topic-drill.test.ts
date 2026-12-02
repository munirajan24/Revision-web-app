import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { interviewQuestions } from './interview-question-bank';
import {
  buildKotlinTopicDrillPrompts,
  KOTLIN_TOPIC_DRILL_TOPICS,
  kotlinTopicDrillMappings,
  migrateKotlinTopicDrillSession,
} from './kotlin-topic-drill';
import { createMobileInterviewSession } from '../engine/mobile-interview';

describe('Kotlin Topic Drill coverage', () => {
  it('maps every Kotlin source question and includes the supplemental SOLID matches', () => {
    const sourceQuestions = interviewQuestions.filter((question) => question.categoryId === 'kotlin');
    const prompts = buildKotlinTopicDrillPrompts();
    const mcqMappings = kotlinTopicDrillMappings.filter((mapping) => mapping.kind === 'mcq');
    const matchingMapping = kotlinTopicDrillMappings.find((mapping) => mapping.kind === 'matching');

    expect(sourceQuestions).toHaveLength(126);
    expect(kotlinTopicDrillMappings).toHaveLength(sourceQuestions.length + 6);
    expect(kotlinTopicDrillMappings.slice(0, sourceQuestions.length).map((mapping) => mapping.sourceQuestionId)).toEqual(
      sourceQuestions.map((question) => question.id),
    );
    expect(kotlinTopicDrillMappings.slice(sourceQuestions.length).map((mapping) => mapping.sourceDisplayId))
      .toEqual(['K127', 'K128', 'K129', 'K130', 'K131', 'K132']);
    expect(new Set(kotlinTopicDrillMappings.map((mapping) => mapping.drillQuestionId)).size)
      .toBe(kotlinTopicDrillMappings.length);
    expect(kotlinTopicDrillMappings.every((mapping) => mapping.sourceQuestion.hasAnswer)).toBe(true);
    expect(prompts).toHaveLength(sourceQuestions.length + 6);
    expect(prompts.map((prompt) => prompt.id)).toEqual(
      [matchingMapping?.drillQuestionId, ...mcqMappings.map((mapping) => mapping.drillQuestionId)],
    );
    expect(prompts[0].kind).toBe('matching');
    expect(mcqMappings).toHaveLength(131);
    expect(mcqMappings.every((mapping) => (
      mapping.kind === 'mcq'
      && mapping.mcq.stem.trim().toLowerCase() !== mapping.sourceQuestion.prompt.trim().toLowerCase()
      && mapping.mcq.options.length === 4
      && mapping.mcq.options.every((option) => option.explanation.trim().length > 0)
      && mapping.mcq.options.filter((option) => option.id === mapping.mcq.correctOptionId).length === 1
      && new Set(mapping.mcq.options.map((option) => option.text.trim().toLowerCase())).size === 4
    ))).toBe(true);
    expect(new Set(mcqMappings.map((mapping) => mapping.kind === 'mcq' ? mapping.mcq.stem.trim().toLowerCase() : ''))
      .size).toBe(mcqMappings.length);
    const mappedStems = new Map(kotlinTopicDrillMappings.map((mapping) => [
      mapping.sourceDisplayId,
      mapping.kind === 'mcq' ? mapping.mcq.stem : mapping.sourceQuestion.prompt,
    ]));
    expect(mappedStems.get('K001')).toContain('Kotlin');
    expect(mappedStems.get('K003')).toContain('JVM libraries');
    expect(mappedStems.get('K038')).toContain('base class');
    expect(mappedStems.get('K039')).toContain('sealed hierarchy');
    expect(mappedStems.get('K059')).toContain('Job');
    expect(mappedStems.get('K073')).toContain('coroutine builders');
    expect(mappedStems.get('K085')).toContain('Flow');
    expect(mappedStems.get('K095')).toContain('transformation');
    expect(mappedStems.get('K115')).toContain('Serializable');
    expect(mappedStems.get('K116')).toContain('Single Responsibility');
    expect(mappedStems.get('K117')).toContain('Open/Closed');
    expect(mappedStems.get('K118')).toContain('Liskov Substitution');
    expect(mappedStems.get('K119')).toContain('Interface Segregation');
    expect(mappedStems.get('K120')).toContain('Dependency Inversion');
    expect(mappedStems.get('K121')).toContain('SOLID');
    expect(mappedStems.get('K122')).toContain('UserViewModel');
    expect(mappedStems.get('K123')).toContain('Net Banking');
    expect(mappedStems.get('K124')).toContain('remote, local, or fake');
    expect(mappedStems.get('K125')).toContain('profile-photo');
    expect(mappedStems.get('K126')).toContain('Hilt');
    expect(mappedStems.get('K127')).toContain('letter S');
    expect(mappedStems.get('K128')).toContain('letter O');
    expect(mappedStems.get('K129')).toContain('letter L');
    expect(mappedStems.get('K130')).toContain('letter I');
    expect(mappedStems.get('K131')).toContain('letter D');
    expect(mappedStems.get('K132')).toContain('Match each SOLID principle');

    const solidMappings = kotlinTopicDrillMappings.filter((mapping) => mapping.topicId === 'solid-principles');
    expect(solidMappings).toHaveLength(17);
    const solidMcqMappings = solidMappings.filter((mapping) => mapping.kind === 'mcq');
    expect(solidMcqMappings).toHaveLength(16);
    expect(solidMcqMappings.slice(0, 5).map((mapping) => mapping.kind === 'mcq' ? mapping.mcq.stem : '')).toEqual([
      'What is the Single Responsibility Principle (SRP)?',
      'What is the Open/Closed Principle (OCP)?',
      'What is the Liskov Substitution Principle (LSP)?',
      'What is the Interface Segregation Principle (ISP)?',
      'What is the Dependency Inversion Principle (DIP)?',
    ]);
    expect(solidMappings.every((mapping) => mapping.kind === 'matching' || mapping.mcq.important)).toBe(true);
    expect(kotlinTopicDrillMappings.filter((mapping) => mapping.topicId !== 'solid-principles')
      .every((mapping) => mapping.kind === 'mcq' && !mapping.mcq.important)).toBe(true);

    const counts = Object.fromEntries(KOTLIN_TOPIC_DRILL_TOPICS.map((topic) => [
      topic.id,
      kotlinTopicDrillMappings.filter((mapping) => mapping.topicId === topic.id).length,
    ]));
    expect(counts).toEqual({
      'kotlin-basics': 56,
      coroutines: 28,
      'kotlin-advanced': 8,
      'kotlin-collections': 22,
      'generics-questions': 1,
      'solid-principles': 17,
    });
    expect(buildKotlinTopicDrillPrompts(['coroutines'])).toHaveLength(28);
    const solidPrompts = buildKotlinTopicDrillPrompts(['solid-principles']);
    expect(solidPrompts).toHaveLength(17);
    expect(solidPrompts[0].kind).toBe('matching');
    expect(solidPrompts.every((prompt) => prompt.important)).toBe(true);
  });

  it('teaches the supplied SOLID definitions and Android examples in the important questions', () => {
    const getQuestion = (sourceDisplayId: string) => {
      const mapping = kotlinTopicDrillMappings.find((item) => item.sourceDisplayId === sourceDisplayId);
      if (!mapping || mapping.kind !== 'mcq') throw new Error(`Missing Kotlin MCQ source question ${sourceDisplayId}.`);
      return mapping.mcq;
    };
    const correctChoice = (sourceDisplayId: string) => {
      const question = getQuestion(sourceDisplayId);
      const choice = question.options.find((option) => option.id === question.correctOptionId);
      if (!choice) throw new Error(`Missing correct answer for ${sourceDisplayId}.`);
      return choice;
    };

    expect(correctChoice('K116').text).toBe('A class should have only one reason to change.');
    expect(correctChoice('K116').explanation).toMatch(/ViewModel should manage UI state instead of handling API calls, database queries and business logic/i);
    expect(correctChoice('K116').explanation).toMatch(/Changing API logic does not require modifying the ViewModel/i);
    expect(correctChoice('K117').text).toBe('A class should be open for extension but closed for modification.');
    expect(correctChoice('K117').explanation).toMatch(/UPIPayment.*CardPayment.*WalletPayment.*NetBankingPayment/i);
    expect(correctChoice('K117').explanation).toMatch(/without modifying the existing payment implementations/i);
    expect(correctChoice('K117').explanation).toMatch(/reduces the risk of breaking existing functionality/i);
    expect(correctChoice('K118').text).toMatch(/parent type.*replaceable.*subtypes.*expected behaviour/i);
    expect(correctChoice('K118').explanation).toContain('`GetUserUseCase` calls `UserRepository.getUser()`');
    expect(correctChoice('K118').explanation).toMatch(/remote repository.*local repository or fake repository.*same behavioural contract/i);
    expect(correctChoice('K118').explanation).toMatch(/UnsupportedOperationException.*supported operation/i);
    expect(correctChoice('K118').explanation).toMatch(/Interchangeable implementations.*easier unit testing/i);
    expect(correctChoice('K119').text).toMatch(/class should not be forced to implement functions it does not need/i);
    expect(correctChoice('K119').explanation).toMatch(/profile photo use case.*PhotoRepository.*unrelated notification or user management functions/i);
    expect(correctChoice('K119').explanation).toMatch(/Smaller interfaces.*fewer unnecessary dependencies and easier testing/i);
    expect(correctChoice('K120').text).toMatch(/High-level business logic.*depend on abstractions, not concrete implementations/i);
    expect(correctChoice('K120').explanation).toMatch(/GetUserUseCase.*UserRepository.*UserRepositoryImpl.*Hilt.*getUser/i);
    expect(correctChoice('K120').explanation).toMatch(/Loose coupling and independent business logic/i);
    expect(correctChoice('K120').explanation).toMatch(/Dependency Inversion is a design principle.*Dependency Injection is a technique.*Hilt is a framework/i);
    expect(correctChoice('K121').text).toMatch(/Single Responsibility.*Open\/Closed.*Liskov Substitution.*Interface Segregation.*Dependency Inversion/s);
    expect(correctChoice('K121').text).toMatch(/reduce coupling.*reusable.*maintainable.*scalable.*testable/i);
    expect(correctChoice('K122').text).toMatch(/ViewModel.*use case.*repository/i);
    expect(correctChoice('K123').text).toMatch(/NetBankingPayment.*payment abstraction/i);
    expect(getQuestion('K124').stem).toMatch(/remote, local, or fake user repositories/i);
    expect(correctChoice('K124').text).toMatch(/UserRepository.*contract.*use case can use any/i);
    expect(correctChoice('K125').text).toMatch(/focused `PhotoRepository`/i);
    expect(correctChoice('K126').text).toMatch(/domain `UserRepository`.*Hilt injects the abstraction/i);
    expect(correctChoice('K127').text).toBe('Separate responsibilities — one reason to change.');
    expect(correctChoice('K128').text).toBe("Extend, don't modify — add functionality safely.");
    expect(correctChoice('K129').text).toBe("Replace, don't break — respect the parent contract.");
    expect(correctChoice('K130').text).toBe('Keep interfaces small — only depend on what you need.');
    expect(correctChoice('K131').text).toBe('Depend on abstractions — interface instead of implementation.');
    expect(['K127', 'K128', 'K129', 'K130', 'K131'].map((sourceId) => getQuestion(sourceId).correctOptionId))
      .toEqual(['c', 'a', 'd', 'b', 'c']);
  });

  it('adds a five-pair SOLID matching question before all existing questions', () => {
    const prompts = buildKotlinTopicDrillPrompts();
    const matchingPrompt = prompts[0];
    if (matchingPrompt.kind !== 'matching' || !matchingPrompt.matchingQuestion) {
      throw new Error('Expected the new SOLID matching question at the start of the drill.');
    }

    expect(matchingPrompt.id).toBe('kotlin-topic-drill:kotlin-solid-principles-match');
    expect(matchingPrompt.matchingQuestion.leftItems.map(({ id }) => id)).toEqual(['srp', 'ocp', 'lsp', 'isp', 'dip']);
    expect(matchingPrompt.matchingQuestion.rightItems.map(({ id }) => id)).toEqual([
      'meaning-dip', 'meaning-lsp', 'meaning-srp', 'meaning-isp', 'meaning-ocp',
    ]);
    expect(matchingPrompt.matchingQuestion.correctMatches).toEqual({
      srp: 'meaning-srp',
      ocp: 'meaning-ocp',
      lsp: 'meaning-lsp',
      isp: 'meaning-isp',
      dip: 'meaning-dip',
    });
    expect(prompts.filter((prompt) => prompt.kind === 'matching')).toHaveLength(1);
    expect(prompts.slice(1).map(({ id }) => id)).toEqual(
      kotlinTopicDrillMappings.filter((mapping) => mapping.kind === 'mcq').map(({ drillQuestionId }) => drillQuestionId),
    );
    expect(buildKotlinTopicDrillPrompts(['coroutines']).every((prompt) => prompt.kind === 'mcq')).toBe(true);
  });

  it('documents every source-to-drill mapping and correct answer in the audit', () => {
    const auditDocument = readFileSync(
      new URL('../../Files/KOTLIN_TOPIC_DRILL_MAPPING_AUDIT.md', import.meta.url),
      'utf8',
    );
    expect(auditDocument).toContain('| **Total** | **126** | **131** | **1** | **0** | **5** |');
    expect(auditDocument).toContain('New drill question');

    KOTLIN_TOPIC_DRILL_TOPICS.forEach((topic) => {
      const mappings = kotlinTopicDrillMappings.filter((mapping) => mapping.topicId === topic.id);
      const matchingCount = mappings.filter((mapping) => mapping.kind === 'matching').length;
      const mcqCount = mappings.filter((mapping) => mapping.kind === 'mcq').length;
      const sourceCount = mappings.length - (topic.id === 'solid-principles' ? 6 : 0);
      const supplementalCount = topic.id === 'solid-principles' ? 5 : 0;
      expect(auditDocument).toContain(
        `| ${topic.title} | ${sourceCount} | ${mcqCount} | ${matchingCount} | 0 | ${supplementalCount} |`,
      );
    });

    kotlinTopicDrillMappings.forEach((mapping) => {
      if (mapping.kind === 'matching') {
        expect(auditDocument).toContain(
          `| ${topicName(mapping.topicId)} | ${mapping.sourceDisplayId} | ${mapping.sourceQuestionId} | ${mapping.drillQuestionId} | ${mapping.sourceQuestion.prompt} | ${mapping.sourceQuestion.prompt} | [Interactive] S → Separate responsibilities; O → Extend, don't modify; L → Replace, don't break; I → Keep interfaces small; D → Depend on abstractions. |`,
        );
        expect(auditDocument).toContain('| S — Single Responsibility Principle | Separate responsibilities — One reason to change. |');
      } else {
        expect(auditDocument).toContain(
          `| ${topicName(mapping.topicId)} | ${mapping.sourceDisplayId} | ${mapping.sourceQuestionId} | ${mapping.drillQuestionId} | ${mapping.sourceQuestion.prompt} | ${mapping.mcq.stem} | [${mapping.mcq.correctOptionId.toUpperCase()}] ${mapping.mcq.options.find((option) => option.id === mapping.mcq.correctOptionId)?.text} |`,
        );
        const optionCells = mapping.mcq.options.map((option) => (
          `**${option.text}** — ${option.explanation}`.replace(/\|/g, '\\|')
        ));
        expect(auditDocument).toContain(`| ${mapping.drillQuestionId} | ${optionCells.join(' | ')} |`);
      }
    });
  });

  it('converts a saved recall session into a paused MCQ session', () => {
    const sourceMapping = kotlinTopicDrillMappings[0];
    const savedPrompt = {
      ...buildKotlinTopicDrillPrompts(['kotlin-basics'])[0],
      text: sourceMapping.sourceQuestion.prompt,
      kind: 'short-answer' as const,
      referenceAnswer: 'Old source answer',
      answerText: 'My saved recall',
      answered: true,
    };
    const savedSession = createMobileInterviewSession([savedPrompt], 'kotlin', 1_000, 1_000, {
      title: 'Kotlin Topic Drill',
      mode: 'topic-drill',
      untimed: true,
    });

    const migrated = migrateKotlinTopicDrillSession(savedSession);

    expect(migrated).toMatchObject({
      mode: 'topic-drill',
      status: 'paused',
      activeIndex: 0,
      prompts: [{
        id: savedPrompt.id,
        kind: 'mcq',
      }],
    });
    expect(migrated.prompts[0].text).not.toBe(savedPrompt.text);
    expect(migrated.prompts[0].note).toBe('My saved recall');
    expect(migrated.prompts[0].options).toHaveLength(4);
    expect(migrated.prompts[0].options?.every((option) => option.explanation)).toBe(true);
  });

  it('migrates stale SOLID sessions to the new important question set', () => {
    const currentPrompt = buildKotlinTopicDrillPrompts(['solid-principles'])[0];
    const savedPrompt = {
      ...currentPrompt,
      text: 'Which list correctly expands the SOLID acronym?',
      important: false,
      answered: true,
      selectedOptionId: 'a',
      answerResult: 'incorrect' as const,
    };
    const savedSession = createMobileInterviewSession([savedPrompt], 'kotlin', 1_000, 1_000, {
      title: 'Kotlin Topic Drill',
      mode: 'topic-drill',
      untimed: true,
    });

    const migrated = migrateKotlinTopicDrillSession(savedSession);

    expect(migrated.status).toBe('paused');
    expect(migrated.prompts[0].text).toBe(currentPrompt.text);
    expect(migrated.prompts[0].important).toBe(true);
    expect(migrated.prompts[0].answered).toBe(false);
    expect(migrated.prompts[0].selectedOptionId).toBeUndefined();
  });

  it('adds supplemental matching questions to full saved SOLID sessions without expanding partial selections', () => {
    const allSolidPrompts = buildKotlinTopicDrillPrompts(['solid-principles']);
    const fullSavedSession = createMobileInterviewSession(
      allSolidPrompts.filter((prompt) => prompt.kind === 'mcq').slice(0, 11),
      'kotlin',
      1_000,
      1_000,
      {
      title: 'Kotlin Topic Drill',
      mode: 'topic-drill',
      untimed: true,
      },
    );
    const migratedFullSession = migrateKotlinTopicDrillSession(fullSavedSession);

    expect(migratedFullSession.status).toBe('paused');
    expect(migratedFullSession.prompts).toHaveLength(17);
    expect(migratedFullSession.prompts[0].kind).toBe('matching');
    expect(migratedFullSession.prompts.slice(-5).map((prompt) => prompt.id)).toEqual(
      allSolidPrompts.slice(-5).map((prompt) => prompt.id),
    );

    const partialSavedSession = createMobileInterviewSession(
      allSolidPrompts.filter((prompt) => prompt.kind === 'mcq').slice(0, 5),
      'kotlin',
      1_000,
      1_000,
      {
      title: 'Kotlin Topic Drill',
      mode: 'topic-drill',
      untimed: true,
      },
    );
    const migratedPartialSession = migrateKotlinTopicDrillSession(partialSavedSession);

    expect(migratedPartialSession.prompts).toHaveLength(5);
  });
});

function topicName(topicId: string): string {
  const topic = KOTLIN_TOPIC_DRILL_TOPICS.find((candidate) => candidate.id === topicId);
  if (!topic) throw new Error(`Unknown Kotlin topic drill topic ${topicId}.`);
  return topic.title;
}
