import { ContributionDay } from '../types/github';

export const generateContributionData = (): ContributionDay[] => {
  const contributions: ContributionDay[] = [];
  const today = new Date();
  const oneYearAgo = new Date(today);
  oneYearAgo.setFullYear(today.getFullYear() - 1);

  for (let d = new Date(oneYearAgo); d <= today; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0];
    const count = Math.random() > 0.3 ? Math.floor(Math.random() * 16) : 0;
    contributions.push({
      date: dateStr,
      count,
    });
  }

  return contributions;
};

export const formatContributionDataForECharts = (data: ContributionDay[]) => {
  return data.map(item => [item.date, item.count]);
};

export const getContributionLevel = (count: number): number => {
  if (count === 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 9) return 3;
  return 4;
};
