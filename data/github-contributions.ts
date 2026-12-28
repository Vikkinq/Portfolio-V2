export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

// Deterministic sample activity. Replace with GitHub data when connected.
export const sampleContributionWeeks: ContributionLevel[][] = Array.from({ length: 53 }, (_, week) =>
  Array.from({ length: 7 }, (_, day) => {
    const score = (week * 37 + day * 17 + week * day * 13) % 100;
    return score < 34 ? 0 : score < 59 ? 1 : score < 80 ? 2 : score < 94 ? 3 : 4;
  }),
);

const sampleCounts = [0, 1, 3, 6, 10];

export const sampleContributionTotal = sampleContributionWeeks
  .flat()
  .reduce<number>((total, level) => total + sampleCounts[level], 0);
