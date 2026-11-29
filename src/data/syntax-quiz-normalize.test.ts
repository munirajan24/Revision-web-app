import { describe, expect, it } from 'vitest';
import { normalizeSyntaxAnswer, syntaxAnswerMatches } from './syntax-quiz-normalize';

describe('Syntax Drill write-in normalization', () => {
  it('ignores whitespace around punctuation and operators and removes a trailing semicolon', () => {
    expect(normalizeSyntaxAnswer('  items . get ( 0 ) ;  ')).toBe('items.get(0)');
    expect(normalizeSyntaxAnswer('score  >=  10')).toBe('score>=10');
  });

  it('matches identifier placeholders but preserves quote style and literal contents', () => {
    expect(syntaxAnswerMatches('name in scores', ['{key} in {map}'])).toBe(true);
    expect(syntaxAnswerMatches('scores . containsKey ( name )', ['{map}.containsKey({key})'])).toBe(true);
    expect(syntaxAnswerMatches("'Ada' in names", ['\"Ada\" in names'])).toBe(false);
    expect(syntaxAnswerMatches('"Ada  Lin" in names', ['"Ada Lin" in names'])).toBe(false);
  });
});
