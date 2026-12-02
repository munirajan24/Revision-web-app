import {
  getMobileInterviewMatchingScore,
  type MobileInterviewMatchingItem,
  type MobileInterviewPrompt,
} from '../engine/mobile-interview';

interface MobileInterviewMatchingProps {
  prompt: MobileInterviewPrompt;
  disabled: boolean;
  onUpdate: (update: Partial<MobileInterviewPrompt>) => void;
  onShuffleReset: () => void;
}

export function MobileInterviewMatching({ prompt, disabled, onUpdate, onShuffleReset }: MobileInterviewMatchingProps) {
  const question = prompt.matchingQuestion;
  if (!question) return null;

  const selections = prompt.matchingSelections ?? {};
  const activeLeftId = prompt.matchingActiveLeftId ?? null;
  const rightItemIds = prompt.matchingRightOrder ?? question.rightItems.map(({ id }) => id);
  const rightItems = rightItemIds.flatMap((id) => {
    const item = question.rightItems.find((rightItem) => rightItem.id === id);
    return item ? [item] : [];
  });
  const matchedCount = Object.keys(selections).length;
  const submitted = prompt.matchingSubmitted === true;

  const assignRightItem = (rightId: string) => {
    if (disabled || submitted || !activeLeftId) return;
    const currentRightId = selections[activeLeftId];
    const currentOwner = Object.entries(selections).find(([, selectedRightId]) => selectedRightId === rightId)?.[0];
    const nextSelections = { ...selections };

    if (currentRightId === rightId) {
      delete nextSelections[activeLeftId];
    } else {
      if (currentOwner && currentOwner !== activeLeftId) {
        if (currentRightId) nextSelections[currentOwner] = currentRightId;
        else delete nextSelections[currentOwner];
      }
      nextSelections[activeLeftId] = rightId;
    }

    onUpdate({ matchingSelections: nextSelections, matchingActiveLeftId: null });
  };

  return (
    <section className="mobile-interview-matching" aria-label="Match the SOLID principles">
      <div className="mobile-interview-matching-progress">
        <div
          className="mobile-interview-matching-progress-track"
          role="progressbar"
          aria-label="Matching progress"
          aria-valuemin={0}
          aria-valuemax={question.leftItems.length}
          aria-valuenow={matchedCount}
        >
          <span style={{ width: `${matchedCount / question.leftItems.length * 100}%` }} />
        </div>
        <strong>{matchedCount} of {question.leftItems.length} matched</strong>
      </div>
      <p className="mobile-interview-matching-instruction">
        {submitted ? 'Your submitted matches and the correct pairings:' : 'Select a principle, then select its meaning.'}
      </p>
      <div className="mobile-interview-matching-columns">
        <div className="mobile-interview-matching-column">
          <h4>SOLID principles</h4>
          {question.leftItems.map((item, index) => {
            const rightId = selections[item.id];
            const correct = question.correctMatches[item.id] === rightId;
            return (
              <button
                type="button"
                key={item.id}
                className={`mobile-interview-matching-card pair-color-${index % 5}${activeLeftId === item.id ? ' is-selected' : ''}${rightId ? ' is-paired' : ''}${submitted ? correct ? ' is-correct' : ' is-incorrect' : ''}`}
                aria-pressed={activeLeftId === item.id}
                disabled={disabled || submitted}
                onClick={() => onUpdate({ matchingActiveLeftId: activeLeftId === item.id ? null : item.id })}
              >
                <span>{item.label}</span>
                {rightId && <small>{submitted ? correct ? 'Correct' : 'Incorrect' : 'Matched'}</small>}
              </button>
            );
          })}
        </div>
        <div className="mobile-interview-matching-column">
          <h4>Meanings</h4>
          {rightItems.map((item) => {
            const owner = Object.entries(selections).find(([, rightId]) => rightId === item.id)?.[0];
            const ownerIndex = question.leftItems.findIndex(({ id }) => id === owner);
            const isCorrectMatch = owner ? question.correctMatches[owner] === item.id : false;
            return (
              <button
                type="button"
                key={item.id}
                className={`mobile-interview-matching-card pair-color-${Math.max(ownerIndex, 0) % 5}${owner ? ' is-paired' : ''}${owner && submitted ? isCorrectMatch ? ' is-correct' : ' is-incorrect' : ''}${activeLeftId && !submitted ? ' is-selectable' : ''}`}
                aria-pressed={activeLeftId !== null && selections[activeLeftId] === item.id}
                disabled={disabled || submitted || activeLeftId === null}
                onClick={() => assignRightItem(item.id)}
              >
                <span>{item.label}</span>
                {item.detail && <small>{item.detail}</small>}
              </button>
            );
          })}
        </div>
      </div>
      {!submitted && (
        <button
          className="secondary-button mobile-interview-matching-reset"
          type="button"
          onClick={onShuffleReset}
          disabled={disabled}
        >
          Shuffle &amp; Reset
        </button>
      )}
      {submitted && (
        <MobileInterviewMatchingAnswer
          prompt={prompt}
          leftItems={question.leftItems}
          rightItems={question.rightItems}
        />
      )}
    </section>
  );
}

export function MobileInterviewMatchingAnswer({
  prompt,
  leftItems = prompt.matchingQuestion?.leftItems ?? [],
  rightItems = prompt.matchingQuestion?.rightItems ?? [],
}: {
  prompt: MobileInterviewPrompt;
  leftItems?: MobileInterviewMatchingItem[];
  rightItems?: MobileInterviewMatchingItem[];
}) {
  const question = prompt.matchingQuestion;
  if (!question) return null;
  const selections = prompt.matchingSelections ?? {};
  const score = prompt.matchingScore ?? getMobileInterviewMatchingScore(prompt);

  return (
    <div className="mobile-interview-matching-results">
      <strong className="mobile-interview-matching-score">Matching score: {score} / {question.leftItems.length}</strong>
      <ol>
        {leftItems.map((leftItem) => {
          const selectedItem = rightItems.find(({ id }) => id === selections[leftItem.id]);
          const correctItem = rightItems.find(({ id }) => id === question.correctMatches[leftItem.id]);
          const correct = selectedItem?.id === correctItem?.id;
          return (
            <li className={correct ? 'is-correct' : 'is-incorrect'} key={leftItem.id}>
              <strong>{leftItem.label}</strong>
              <span className={correct ? 'is-correct' : 'is-incorrect'}>
                <small>Your match:</small> {selectedItem?.label ?? 'No match submitted'}
              </span>
              {!correct && <span className="is-correct"><small>Correct match:</small> {correctItem?.label}</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
