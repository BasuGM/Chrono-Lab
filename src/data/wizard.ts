export interface WizardOption {
  id: string
  label: string
}

export interface WizardQuestion {
  id: string
  prompt: string
  options: WizardOption[]
}

export const WIZARD_QUESTIONS: WizardQuestion[] = [
  {
    id: 'timezone',
    prompt: 'Do you need time zones?',
    options: [
      { id: 'none', label: 'Local dates only' },
      { id: 'some', label: 'Occasional conversion' },
      { id: 'first', label: 'Time zones are first-class' },
    ],
  },
  {
    id: 'immutable',
    prompt: 'Must values stay immutable?',
    options: [
      { id: 'yes', label: 'Yes' },
      { id: 'no', label: 'Not required' },
    ],
  },
  {
    id: 'bundle',
    prompt: 'How tight is the bundle budget?',
    options: [
      { id: 'tiny', label: 'As small as possible' },
      { id: 'moderate', label: 'Moderate' },
      { id: 'open', label: 'Size is secondary' },
    ],
  },
  {
    id: 'temporal',
    prompt: 'Are you ready to adopt Temporal?',
    options: [
      { id: 'yes', label: 'Yes, including a polyfill' },
      { id: 'later', label: 'Not yet' },
    ],
  },
  {
    id: 'calendars',
    prompt: 'Do you need non-Gregorian calendars?',
    options: [
      { id: 'yes', label: 'Yes' },
      { id: 'no', label: 'Gregorian is enough' },
    ],
  },
]

export type WizardAnswers = Record<string, string>

const LIBRARY_IDS = [
  'date-fns',
  'dayjs',
  'luxon',
  'internationalized',
  'temporal',
  'moment',
] as const

export function rankLibraries(answers: WizardAnswers): { id: string; score: number }[] {
  const scores: Record<string, number> = Object.fromEntries(
    LIBRARY_IDS.map((id) => [id, 0]),
  )

  if (answers.timezone === 'none') {
    scores['date-fns'] += 3
    scores.dayjs += 3
  }
  if (answers.timezone === 'some') {
    scores.dayjs += 3
    scores.luxon += 3
    scores['date-fns'] += 2
  }
  if (answers.timezone === 'first') {
    scores.temporal += 4
    scores.luxon += 4
    scores.internationalized += 3
    scores.dayjs += 1
  }

  if (answers.immutable === 'yes') {
    scores.moment -= 8
    scores['date-fns'] += 1
    scores.luxon += 1
    scores.temporal += 1
    scores.internationalized += 1
  }

  if (answers.bundle === 'tiny') {
    scores['date-fns'] += 4
    scores.dayjs += 3
    scores.temporal += 2
    scores.luxon -= 1
    scores.moment -= 4
  }
  if (answers.bundle === 'moderate') {
    scores['date-fns'] += 2
    scores.dayjs += 2
    scores.luxon += 1
  }
  if (answers.bundle === 'open') {
    scores.luxon += 2
    scores.temporal += 1
  }

  if (answers.temporal === 'yes') {
    scores.temporal += 5
  } else {
    scores.temporal -= 2
  }

  if (answers.calendars === 'yes') {
    scores.internationalized += 5
    scores.temporal += 4
  }

  return LIBRARY_IDS.map((id) => ({ id, score: scores[id] })).sort(
    (a, b) => b.score - a.score,
  )
}
