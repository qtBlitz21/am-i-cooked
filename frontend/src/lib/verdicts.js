// Change the "from" numbers to move the verdict boundaries.
// They are jokes, not official grades. Keep them ordered from high to low.
export const VERDICTS = [
  { id: 'weapon', from: 80, title: 'ACADEMIC WEAPON', message: "You're the final boss of the classroom.", color: '#D7F45B', reaction: 'too cool to fry' },
  { id: 'back', from: 70, title: "WE'RE SO BACK", message: 'You might actually know what you’re doing.', color: '#C8B5F5', reaction: 'lightly toasted' },
  { id: 'concerning', from: 60, title: "IT'S GETTING CONCERNING", message: 'Maybe open a textbook?', color: '#FFF3D6', reaction: 'starting to sizzle' },
  { id: 'over', from: 0, title: "IT'S SO OVER", message: 'We need to have a serious conversation.', color: '#FF624B', reaction: 'extra crispy' },
]

// The model's average error, measured in the notebook.
export const TYPICAL_ERROR = 6

/** Whole number, for display. The model's own number is never changed. */
export const toDisplay = (score) => Math.round(score)

export const getVerdict = (score) => VERDICTS.find((v) => toDisplay(score) >= v.from) ?? VERDICTS.at(-1)
