const stringLiteralPattern = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g;
const identifierPattern = '[A-Za-z_][A-Za-z0-9_]*';

export function normalizeSyntaxAnswer(value: string): string {
  const literals: string[] = [];
  const protectedLiterals = value.replace(stringLiteralPattern, (literal) => {
    const token = `\u0000${literals.length}\u0000`;
    literals.push(literal);
    return token;
  });
  const normalized = protectedLiterals
    .trim()
    .replace(/;\s*$/, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([()[\]{}.,:])\s*/g, '$1')
    .replace(/\s*(->|=>|==|!=|<=|>=|\+\+|--|\+=|-=|\*=|\/=|&&|\|\||[=+\-*/<>!&|%])\s*/g, '$1')
    .trim();

  return literals.reduce(
    (result, literal, index) => result.replace(`\u0000${index}\u0000`, literal),
    normalized,
  );
}

export function syntaxAnswerMatches(answer: string, acceptedTemplates: readonly string[]): boolean {
  const normalizedAnswer = normalizeSyntaxAnswer(answer);
  return acceptedTemplates.some((template) => {
    const normalizedTemplate = normalizeSyntaxTemplate(template);
    const patternBody = normalizedTemplate
      .split(/\u0002\d+\u0002/g)
      .map(escapeRegExp)
      .join(identifierPattern);
    const pattern = new RegExp(`^${patternBody}$`);
    return pattern.test(normalizedAnswer);
  });
}

function normalizeSyntaxTemplate(template: string): string {
  let placeholderIndex = 0;
  const protectedTemplate = template.replace(/\{[A-Za-z_][A-Za-z0-9_]*\}/g, () => (
    `\u0002${placeholderIndex++}\u0002`
  ));
  return normalizeSyntaxAnswer(protectedTemplate);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
