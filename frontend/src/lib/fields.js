// Everything the website knows about the four inputs.
// The names must match the columns the model was trained with.

const pick = (value, options) => options.find(([limit]) => value <= limit)[1]

export const FIELDS = [
  {
    name: 'study_hours', label: 'Study hours', unit: 'hours a day', short: 'h', max: 24, step: 0.5, color: 'lime',
    description: "Be honest. Netflix doesn't count.",
    remark: (v) => pick(v, [
      [0, 'Bold strategy.'],
      [2, 'The textbook misses you.'],
      [5, 'Respectable. Suspicious, but respectable.'],
      [9, 'Your desk knows you by name.'],
      [24, 'The algorithm stops being impressed after 9.'],
    ]),
  },
  {
    name: 'attendance_percent', label: 'Attendance', unit: '%', short: '%', max: 100, step: 1, color: 'lilac',
    description: 'Does your professor recognise your face?',
    remark: (v) => pick(v, [
      [25, 'You are a campus legend. Nobody has seen you.'],
      [60, 'A guest appearance here and there.'],
      [80, 'Present in body, at least.'],
      [99, 'The front row knows your name.'],
      [100, 'Do you live there?'],
    ]),
  },
  {
    name: 'previous_score', label: 'Previous exam score', unit: 'out of 100', short: '/100', max: 100, step: 1, color: 'tomato',
    description: 'The damage has already been done?',
    remark: (v) => pick(v, [
      [35, "We don't talk about that exam."],
      [60, 'A character-building experience.'],
      [80, 'Your relatives would call it fine.'],
      [99, 'Okay, show-off.'],
      [100, 'So why are you even here?'],
    ]),
  },
  {
    name: 'sleep_hours', label: 'Sleep hours', unit: 'hours a night', short: 'h', max: 24, step: 0.5, color: 'cobalt',
    description: 'Are you sleeping or just temporarily unconscious?',
    remark: (v) => pick(v, [
      [3, "That's a nap with ambitions."],
      [6, 'Powered by caffeine and denial.'],
      [9, 'Wait, a functioning human?'],
      [14, 'Even your cat is worried.'],
      [24, 'Please blink twice.'],
    ]),
  },
]

export const EMPTY = Object.fromEntries(FIELDS.map((f) => [f.name, '']))

/** Checks what was typed. Returns the numbers, plus a message for each bad field. */
export function readValues(typed) {
  const numbers = {}
  const errors = {}
  for (const { name, max } of FIELDS) {
    const text = String(typed[name]).trim()
    const number = Number(text)
    if (text === '') errors[name] = 'This one needs a number.'
    else if (!Number.isFinite(number) || number < 0 || number > max) errors[name] = `Pick a number from 0 to ${max}.`
    else numbers[name] = number
  }
  return { numbers, errors, ok: Object.keys(errors).length === 0 }
}
