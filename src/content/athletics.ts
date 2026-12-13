export type MilestoneKind = 'Start' | 'Medal' | 'PB' | 'Transition';

export interface Milestone {
  year: string;
  kind: MilestoneKind;
  title: string;
  detail: string;
  body: string;
  /** Photo path. TODO: add real photos. */
  image?: string;
}

export const athleticsHeading = 'Track & field, one lap at a time.';
export const athleticsIntro =
  'Years of training taught me what I still use at work: steady reps, honest numbers and good handoffs.';

// TODO: replace these placeholders with real milestones.
export const milestones: Milestone[] = [
  {
    year: '2010',
    kind: 'Start',
    title: 'Joined the local athletics club',
    detail: 'Sprints & jumps',
    body: 'Placeholder: where it started, with the club, the coach and the first season.'
  },
  {
    year: '2013',
    kind: 'Medal',
    title: 'Regional youth championships',
    detail: 'Gold · 200m',
    body: 'Placeholder: a first big win and what it took to get there.'
  },
  {
    year: '2015',
    kind: 'Medal',
    title: 'Norwegian junior championships',
    detail: 'Silver · 4×100m relay',
    body: 'Placeholder: a national podium with the relay team.'
  },
  {
    year: '2017',
    kind: 'PB',
    title: 'Personal best season',
    detail: '100m · 10.8s',
    body: 'Placeholder: the season when the training finally added up.'
  },
  {
    year: '2019',
    kind: 'Transition',
    title: 'From the track to tech',
    detail: 'Still training, now for fun',
    body: 'Placeholder: hanging up the spikes to focus on studies and engineering.'
  }
];
