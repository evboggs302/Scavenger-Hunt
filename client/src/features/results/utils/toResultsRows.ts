export type ResultsMetrics = {
  total_responses: number;
  rejection_ratio: number;
  avg_response_time: number;
};

export type ResultsRow = {
  id: string;
  scope: "Hunt" | "Team" | "Clue";
  name: string;
  totalResponses: number;
  rejectionRatio: number;
  avgResponseTime: number;
};

type ResultsTeam = {
  _id: string;
  members?: readonly string[] | null;
  analytics?: ResultsMetrics | null;
};

type ResultsClue = {
  _id: string;
  order_number: number;
  description: string;
  analytics?: ResultsMetrics | null;
};

export type ResultsSource = {
  _id: string;
  name: string;
  analytics?: ResultsMetrics | null;
  teams?: readonly (ResultsTeam | null)[] | null;
  clues?: readonly (ResultsClue | null)[] | null;
};

export type ResultsRowFilters = {
  clueIds?: readonly string[] | null;
  teamIds?: readonly string[] | null;
};

const selectedIds = (ids?: readonly string[] | null) =>
  new Set((ids ?? []).map((id) => id.trim()).filter((id) => id.length > 0));

const metricsOf = (analytics?: ResultsMetrics | null) => ({
  totalResponses: analytics?.total_responses ?? 0,
  rejectionRatio: analytics?.rejection_ratio ?? 0,
  avgResponseTime: analytics?.avg_response_time ?? 0,
});

export const toResultsRows = (
  hunt?: ResultsSource | null,
  filters?: ResultsRowFilters
): ResultsRow[] => {
  if (!hunt?._id) return [];

  const teamIds = selectedIds(filters?.teamIds);
  const clueIds = selectedIds(filters?.clueIds);
  const rows: ResultsRow[] = [
    {
      id: `hunt-${hunt._id}`,
      scope: "Hunt",
      name: hunt.name || "Hunt",
      ...metricsOf(hunt.analytics),
    },
  ];

  for (const team of hunt.teams ?? []) {
    if (!team?._id) continue;
    if (teamIds.size > 0 && !teamIds.has(team._id)) continue;
    const members = (team.members ?? []).filter((member) => member.length > 0);
    rows.push({
      id: `team-${team._id}`,
      scope: "Team",
      name: members.length ? members.join(", ") : "Unnamed team",
      ...metricsOf(team.analytics),
    });
  }

  for (const clue of hunt.clues ?? []) {
    if (!clue?._id) continue;
    if (clueIds.size > 0 && !clueIds.has(clue._id)) continue;
    rows.push({
      id: `clue-${clue._id}`,
      scope: "Clue",
      name: `${clue.order_number}. ${clue.description}`,
      ...metricsOf(clue.analytics),
    });
  }

  return rows;
};
