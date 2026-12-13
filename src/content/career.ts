export interface Role {
  years: string;
  current: boolean;
  title: string;
  company: string;
  summary: string;
  points: string[];
  tags: string[];
}

export const careerHeading =
  "Building the data hub behind Norway's power market.";

export const roles: Role[] = [
  {
    years: '2024 — Present',
    current: true,
    title: 'Software Engineer',
    company: 'Elhub',
    summary:
      'Working on the platform that handles metering data and market processes for the Norwegian power market.',
    points: [
      'Build features end to end, from React and TypeScript front ends to Kotlin and Java services.',
      'Help the team ship with confidence through review standards, internal tooling and automation.'
    ],
    tags: ['TypeScript', 'React', 'Kotlin', 'Java']
  }
];
