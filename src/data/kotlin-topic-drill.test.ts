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
  it('creates exactly one answered drill prompt for every Kotlin source question', () => {
    const sourceQuestions = interviewQuestions.filter((question) => question.categoryId === 'kotlin');
    const prompts = buildKotlinTopicDrillPrompts();

    expect(sourceQuestions).toHaveLength(126);
    expect(kotlinTopicDrillMappings).toHaveLength(sourceQuestions.length);
    expect(kotlinTopicDrillMappings.map((mapping) => mapping.sourceQuestionId)).toEqual(
      sourceQuestions.map((question) => question.id),
    );
    expect(new Set(kotlinTopicDrillMappings.map((mapping) => mapping.drillQuestionId)).size)
      .toBe(kotlinTopicDrillMappings.length);
    expect(kotlinTopicDrillMappings.every((mapping) => mapping.sourceQuestion.hasAnswer)).toBe(true);
    expect(prompts).toHaveLength(sourceQuestions.length);
    expect(prompts.map((prompt) => prompt.id)).toEqual(
      kotlinTopicDrillMappings.map((mapping) => mapping.drillQuestionId),
    );
    expect(prompts.every((prompt) => prompt.kind === 'mcq')).toBe(true);
    expect(kotlinTopicDrillMappings.every((mapping) => (
      mapping.mcq.stem.trim().toLowerCase() !== mapping.sourceQuestion.prompt.trim().toLowerCase()
      && mapping.mcq.options.length === 4
      && mapping.mcq.options.every((option) => option.explanation.trim().length > 0)
      && mapping.mcq.options.filter((option) => option.id === mapping.mcq.correctOptionId).length === 1
      && new Set(mapping.mcq.options.map((option) => option.text.trim().toLowerCase())).size === 4
    ))).toBe(true);
    expect(new Set(kotlinTopicDrillMappings.map((mapping) => mapping.mcq.stem.trim().toLowerCase())).size)
      .toBe(kotlinTopicDrillMappings.length);
    const mappedStems = new Map(kotlinTopicDrillMappings.map((mapping) => [mapping.sourceDisplayId, mapping.mcq.stem]));
    expect(mappedStems.get('K001')).toContain('Kotlin');
    expect(mappedStems.get('K003')).toContain('JVM libraries');
    expect(mappedStems.get('K038')).toContain('base class');
    expect(mappedStems.get('K039')).toContain('sealed hierarchy');
    expect(mappedStems.get('K059')).toContain('Job');
    expect(mappedStems.get('K073')).toContain('coroutine builders');
    expect(mappedStems.get('K085')).toContain('Flow');
    expect(mappedStems.get('K095')).toContain('transformation');
    expect(mappedStems.get('K115')).toContain('Serializable');
    expect(mappedStems.get('K116')).toContain('SOLID');
    expect(mappedStems.get('K117')).toContain('Single Responsibility');
    expect(mappedStems.get('K118')).toContain('Open-Closed');
    expect(mappedStems.get('K120')).toContain('Liskov Substitution');
    expect(mappedStems.get('K122')).toContain('Interface Segregation');
    expect(mappedStems.get('K124')).toContain('Dependency Inversion');
    expect(mappedStems.get('K126')).toContain('Dependency Inversion');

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
      'solid-principles': 11,
    });
    expect(buildKotlinTopicDrillPrompts(['coroutines'])).toHaveLength(28);
    expect(buildKotlinTopicDrillPrompts(['solid-principles'])).toHaveLength(11);
  });

  it('documents every source-to-MCQ mapping and correct answer in the audit', () => {
    const auditDocument = readFileSync(
      new URL('../../Files/KOTLIN_TOPIC_DRILL_MAPPING_AUDIT.md', import.meta.url),
      'utf8',
    );
    expect(auditDocument).toContain('| **Total** | **126** | **126** | **0** |');
    expect(auditDocument).toContain('New MCQ question');

    KOTLIN_TOPIC_DRILL_TOPICS.forEach((topic) => {
      const mappings = kotlinTopicDrillMappings.filter((mapping) => mapping.topicId === topic.id);
      expect(auditDocument).toContain(`| ${topic.title} | ${mappings.length} | ${mappings.length} | 0 |`);
    });

    kotlinTopicDrillMappings.forEach((mapping) => {
      expect(auditDocument).toContain(
        `| ${topicName(mapping.topicId)} | ${mapping.sourceDisplayId} | ${mapping.sourceQuestionId} | ${mapping.drillQuestionId} | ${mapping.sourceQuestion.prompt} | ${mapping.mcq.stem} | [${mapping.mcq.correctOptionId.toUpperCase()}] ${mapping.mcq.options.find((option) => option.id === mapping.mcq.correctOptionId)?.text} |`,
      );
      const optionCells = mapping.mcq.options.map((option) => (
        `**${option.text}** — ${option.explanation}`.replace(/\|/g, '\\|')
      ));
      expect(auditDocument).toContain(`| ${mapping.drillQuestionId} | ${optionCells.join(' | ')} |`);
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
});

function topicName(topicId: string): string {
  const topic = KOTLIN_TOPIC_DRILL_TOPICS.find((candidate) => candidate.id === topicId);
  if (!topic) throw new Error(`Unknown Kotlin topic drill topic ${topicId}.`);
  return topic.title;
}
