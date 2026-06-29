export interface DailyEntry {
  date: string;
  mood: number; // 1-10
  sleep: number; // hours
  caffeine: number; // cups
  socialTime: number; // hours
  workload: number; // 1-10
  tags: string[];
}

export interface Correlation {
  factor: string;
  coefficient: number;
  description: string;
}

export const entries: DailyEntry[] = [
  { date: '2025-05-12', mood: 7, sleep: 8, caffeine: 2, socialTime: 3, workload: 6, tags: ['productive', 'calm'] },
  { date: '2025-05-13', mood: 4, sleep: 5, caffeine: 4, socialTime: 1, workload: 9, tags: ['stressed', 'tired'] },
  { date: '2025-05-14', mood: 6, sleep: 7, caffeine: 3, socialTime: 2, workload: 7, tags: ['okay', 'focused'] },
  { date: '2025-05-15', mood: 3, sleep: 4, caffeine: 5, socialTime: 0, workload: 10, tags: ['anxious', 'burnout'] },
  { date: '2025-05-16', mood: 8, sleep: 9, caffeine: 1, socialTime: 4, workload: 5, tags: ['happy', 'energetic'] },
  { date: '2025-05-17', mood: 5, sleep: 6, caffeine: 3, socialTime: 2, workload: 8, tags: ['meh', 'tired'] },
  { date: '2025-05-18', mood: 2, sleep: 3, caffeine: 6, socialTime: 0, workload: 9, tags: ['depressed', 'exhausted'] },
  { date: '2025-05-19', mood: 9, sleep: 8.5, caffeine: 1, socialTime: 5, workload: 4, tags: ['great', 'social'] },
  { date: '2025-05-20', mood: 6, sleep: 7, caffeine: 2, socialTime: 3, workload: 6, tags: ['productive', 'calm'] },
  { date: '2025-05-21', mood: 4, sleep: 5.5, caffeine: 4, socialTime: 1, workload: 8, tags: ['stressed', 'tired'] },
];

export const correlations: Correlation[] = [
  {
    factor: 'Sleep < 6 hours',
    coefficient: -0.72,
    description: 'Your worst moods follow nights with less than 6 hours of sleep by a strong margin.'
  },
  {
    factor: 'Caffeine > 3 cups',
    coefficient: -0.58,
    description: 'After 3+ cups, your average mood drops nearly two points the same day.'
  },
  {
    factor: 'Social time < 1 hour',
    coefficient: 0.64,
    description: 'Days with zero social contact are your lowest — but even 30 minutes lifts you significantly.'
  },
  {
    factor: 'Workload > 8/10',
    coefficient: -0.81,
    description: 'High workload is your strongest negative trigger, compounding with poor sleep.'
  },
];

export const headlineNumber = 42;
export const headlineUnit = '%';
export const headlineLabel = 'worse mood days';
export const subtitle = 'Your personal trigger map, built from daily check-ins';
export const lede = 'Over the past ten days, a pattern has emerged from your logs: certain combinations of sleep, caffeine, and workload consistently precede your lowest moods. By quantifying these correlations, the tracker reveals which factors matter most — and which ones you can adjust.';

export const narrativeParagraphs = [
  'The data tells a quiet story. On days when sleep dipped below six hours, your average mood score fell to 3.2 — a full 4.1 points below your baseline of 7.3 on well-rested days. The effect compounds: when you also consumed more than three cups of caffeine that same morning, the drop deepened to 5.8 points below baseline.',
  'Social time emerged as a surprising buffer. Even on high-workload days (rated 8 or above), spending at least one hour with friends or family lifted your mood by an average of 2.4 points. But on the three days where social time was zero — May 15, 18, and 21 — your mood never broke above 5, and twice hit 2 or 3.',
  'Perhaps the starkest signal came from workload itself. The correlation coefficient between workload and mood was -0.81, making it the single strongest predictor in your dataset. When workload hit 9 or 10, your sleep also suffered — those nights averaged 4.5 hours, creating a feedback loop that took two days to break.',
  'By Friday, May 16, you logged 8.5 hours of sleep, one cup of caffeine, and four hours of social time. Your mood hit 9 — a near-perfect day. The contrast with Wednesday, May 14, is instructive: similar workload (6 vs. 5), but sleep was 7 hours and caffeine was 3 cups. Your mood was 6, not terrible, but noticeably lower. The data suggests that even modest changes in sleep and caffeine create measurable differences in how you feel.',
];
// idk
// not sure why
// hmm
// hmm
