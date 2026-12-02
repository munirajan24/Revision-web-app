import { describe, expect, it } from 'vitest';
import {
  ANDROID_TOPIC_DRILL_TOPICS,
  androidTopicDrillMappings,
  buildAndroidTopicDrillPrompts,
  migrateAndroidTopicDrillSession,
} from './android-topic-drill';
import { createMobileInterviewSession } from '../engine/mobile-interview';

describe('Android Topic Drill mappings', () => {
  it('maps every Android source question exactly once, including nested topics', () => {
    expect(androidTopicDrillMappings).toHaveLength(196);
    expect(new Set(androidTopicDrillMappings.map((mapping) => mapping.sourceQuestionId)).size).toBe(196);
    expect(Object.fromEntries(ANDROID_TOPIC_DRILL_TOPICS.map(({ id, title }) => [
      title,
      androidTopicDrillMappings.filter((mapping) => mapping.topicId === id).length,
    ]))).toEqual({
      'Android Basics': 35,
      'Old Android Java components': 40,
      'Android Advanced Questions': 5,
      'Security and data protection': 8,
      'Jetpack components': 4,
      'Jetpack components / Work Manager⭐': 16,
      'Jetpack components / Other Components': 14,
      'Jetpack Compose': 16,
      'Jetpack Compose / Advanced in Compose': 35,
      RxJava: 3,
      'Dependency Injection': 3,
      'Dependency Injection / Dagger 2': 4,
      'Dependency Injection / Hilt': 2,
      Firebase: 2,
      Analytics: 1,
      'Android Coding': 8,
    });
    expect(androidTopicDrillMappings.filter((mapping) => mapping.sourceDisplayId === 'A180')).toHaveLength(1);
    const sourceWithoutAnswer = androidTopicDrillMappings.find((mapping) => mapping.sourceDisplayId === 'A180');
    expect(sourceWithoutAnswer?.sourceAnswerStatus).toBe('missing');
    expect(sourceWithoutAnswer?.mcq.options.find((option) => option.id === sourceWithoutAnswer.mcq.correctOptionId)?.text)
      .toContain('constructor injection');
    expect(androidTopicDrillMappings.find((mapping) => mapping.sourceDisplayId === 'A048')?.sourceAnswerStatus).toBe('image-only');
    expect(androidTopicDrillMappings.find((mapping) => mapping.sourceDisplayId === 'A071')?.sourceAnswerStatus).toBe('image-only');
    expect(ANDROID_TOPIC_DRILL_TOPICS.map(({ title }) => title)).toContain('Jetpack components / Work Manager⭐');
    expect(ANDROID_TOPIC_DRILL_TOPICS.map(({ title }) => title)).toContain('Jetpack Compose / Advanced in Compose');
    expect(ANDROID_TOPIC_DRILL_TOPICS.map(({ title }) => title)).toContain('Dependency Injection / Dagger 2');
  });

  it('provides a unique four-choice MCQ with explanations for every mapped source question', () => {
    for (const mapping of androidTopicDrillMappings) {
      expect(mapping.mcq.stem.length, mapping.sourceDisplayId).toBeGreaterThan(0);
      expect(mapping.mcq.stem, mapping.sourceDisplayId).toMatch(/\?$/);
      expect(mapping.mcq.stem, mapping.sourceDisplayId).not.toMatch(/A developer is reviewing|needs guidance on/i);
      expect(mapping.mcq.stem, mapping.sourceDisplayId).not.toMatch(/best describes (?:What|How|Why|When|Who|Where)\b/);
      expect(mapping.mcq.options, mapping.sourceDisplayId).toHaveLength(4);
      expect(new Set(mapping.mcq.options.map(({ text }) => text)).size, mapping.sourceDisplayId).toBe(4);
      expect(mapping.mcq.options.every(({ explanation }) => explanation.trim().length > 0), mapping.sourceDisplayId).toBe(true);
      expect(mapping.mcq.options.filter(({ id }) => id === mapping.mcq.correctOptionId), mapping.sourceDisplayId).toHaveLength(1);
    }
    expect(buildAndroidTopicDrillPrompts()).toHaveLength(196);
  });

  it('presents the sensor question as a device-dependent Android API question', () => {
    const sensorQuestion = androidTopicDrillMappings.find(({ sourceDisplayId }) => sourceDisplayId === 'A027');
    if (!sensorQuestion) throw new Error('Expected to find Android source question A027.');
    expect(sensorQuestion.mcq.stem).toMatch(/fixed number of sensors/i);
    const correctOption = sensorQuestion.mcq.options.find(({ id }) => id === sensorQuestion.mcq.correctOptionId);
    expect(correctOption?.text).toMatch(/no fixed sensor count/i);
    expect(correctOption?.text).toMatch(/SensorManager/i);
    expect(sensorQuestion.mcq.options.every(({ text }) => /sensor|SensorManager/i.test(text))).toBe(true);
  });

  it('uses focused, technically sound wording for previously weak questions', () => {
    const getQuestion = (sourceDisplayId: string) => {
      const question = androidTopicDrillMappings.find((mapping) => mapping.sourceDisplayId === sourceDisplayId);
      if (!question) throw new Error(`Expected to find Android source question ${sourceDisplayId}.`);
      return question.mcq;
    };
    const correctText = (sourceDisplayId: string) => {
      const question = getQuestion(sourceDisplayId);
      return question.options.find(({ id }) => id === question.correctOptionId)?.text ?? '';
    };

    expect(getQuestion('A185').stem).toMatch(/which annotation belongs on an application subclass/i);
    expect(correctText('A185')).toContain('@HiltAndroidApp');
    expect(correctText('A190')).toMatch(/remember\s*\{?\s*mutableStateOf\(0\)/);
    expect(correctText('A193')).toMatch(/enums represent a fixed set/i);
    expect(correctText('A193')).toMatch(/sealed classes represent a closed set/i);
    expect(getQuestion('A194').stem).toMatch(/referenced directly as AppConfig/i);
    expect(correctText('A194')).toContain('object AppConfig');
    expect(getQuestion('A002').stem).toMatch(/layers form the Android platform architecture/i);
    expect(correctText('A002')).toContain('hardware abstraction layer');
    expect(correctText('A007')).toContain('Android Debug Bridge');
    expect(getQuestion('A008').stem).toMatch(/legacy Android development tools/i);
    expect(correctText('A008')).toContain('Dalvik Debug Monitor Server');
    expect(correctText('A026')).toMatch(/setContentView is normally called in onCreate/i);
    expect(correctText('A029')).toMatch(/SensorManager.*SensorEventListener/i);
    expect(correctText('A030')).toMatch(/A deep link is a URI/i);
    expect(correctText('A030')).not.toMatch(/SensorManager/i);
    expect(correctText('A035')).toMatch(/WeakReference.*without keeping it strongly reachable/i);
    expect(correctText('A033')).toMatch(/Profile before optimizing/i);
    expect(correctText('A045')).toMatch(/NinePatch.*stretchable and content regions/i);
    expect(correctText('A049')).toMatch(/ViewHolder recycling.*DiffUtil/i);
    expect(correctText('A050')).toMatch(/inspect and modify requests and responses/i);
    expect(correctText('A056')).toMatch(/source dependencies inward toward stable business rules/i);
    expect(correctText('A078')).toMatch(/Java source and target compatibility/i);
    expect(correctText('A080')).toMatch(/android:exported.*launched by other apps/i);
    expect(correctText('A082')).toMatch(/R8/i);
    expect(correctText('A108')).toMatch(/locale-specific resource directories/i);
    expect(correctText('A145')).toMatch(/composing UI from small reusable functions/i);
    expect(androidTopicDrillMappings.flatMap(({ mcq }) => mcq.options).every(({ text }) =>
      !/Android behavior is identical across every API level|standard way to address this concern|adding work to the main thread/i.test(text),
    )).toBe(true);
  });

  it('updates outdated saved sessions to the current professional question content', () => {
    const sensorQuestion = androidTopicDrillMappings.find(({ sourceDisplayId }) => sourceDisplayId === 'A027');
    if (!sensorQuestion) throw new Error('Expected to find Android source question A027.');
    const currentPrompt = buildAndroidTopicDrillPrompts([sensorQuestion.topicId])
      .find(({ id }) => id === sensorQuestion.drillQuestionId);
    if (!currentPrompt) throw new Error('Expected to find the current prompt for A027.');
    const savedPrompt = {
      ...currentPrompt,
      text: 'A developer is reviewing the Android topic "Android Basics" and needs guidance on many sensors in Android. Which response is technically accurate?',
      options: currentPrompt.options?.map((option) => ({
        ...option,
        text: `Outdated choice ${option.id}`,
      })),
      correctOptionId: 'a',
      selectedOptionId: 'b',
      answerResult: 'incorrect' as const,
      answered: true,
    };
    const savedSession = createMobileInterviewSession([savedPrompt], 'kotlin', 1, 1000, {
      title: 'Android Topic Drill',
      mode: 'android-topic-drill',
      questionTimeLimitSeconds: 30,
    });

    const migrated = migrateAndroidTopicDrillSession(savedSession);

    expect(migrated.status).toBe('paused');
    expect(migrated.prompts[0].text).toBe(sensorQuestion.mcq.stem);
    expect(migrated.prompts[0].options).toEqual(sensorQuestion.mcq.options);
    expect(migrated.prompts[0]).toMatchObject({
      answered: false,
      skipped: false,
      remainingSeconds: 30,
    });
    expect(migrated.prompts[0].selectedOptionId).toBeUndefined();
    expect(migrated.prompts[0].answerResult).toBeUndefined();
  });
});
