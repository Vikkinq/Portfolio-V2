import "server-only";
import { cacheLife } from "next/cache";

export type ContributionDay = { date: string; weekday: number; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type ContributionCalendar = { total: number; weeks: { days: ContributionDay[] }[] };
export type GitHubContributionsResult = { calendar: ContributionCalendar | null; profileUrl: string };

type GraphQLResponse = {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              weekday: number;
              contributionCount: number;
              contributionLevel: string;
            }[];
          }[];
        };
      };
    } | null;
  };
  errors?: unknown[];
};

const levels: Record<string, ContributionDay["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

export async function getGitHubContributions(): Promise<GitHubContributionsResult> {
  "use cache";
  cacheLife("hours");

  const username = process.env.GITHUB_USERNAME;
  const token = process.env.GITHUB_TOKEN;
  const profileUrl = username ? `https://github.com/${encodeURIComponent(username)}` : "https://github.com/";
  if (!username || !token) return { calendar: null, profileUrl };

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "portfolio-v2" },
      body: JSON.stringify({
        query: "query Contributions($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date weekday contributionCount contributionLevel } } } } } }",
        variables: { login: username },
      }),
      cache: "no-store",
    });
    if (!response.ok) return { calendar: null, profileUrl };

    const result = (await response.json()) as GraphQLResponse;
    const calendar = result.data?.user?.contributionsCollection?.contributionCalendar;
    if (result.errors?.length || !calendar) return { calendar: null, profileUrl };

    return {
      profileUrl,
      calendar: {
        total: calendar.totalContributions,
        weeks: calendar.weeks.map((week) => ({
          days: week.contributionDays.map((day) => ({
            date: day.date,
            weekday: day.weekday,
            count: day.contributionCount,
            level: levels[day.contributionLevel] ?? 0,
          })),
        })),
      },
    };
  } catch {
    return { calendar: null, profileUrl };
  }
}
