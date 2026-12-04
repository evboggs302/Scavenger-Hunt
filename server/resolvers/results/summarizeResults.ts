/**
 * Metrics are derived from stored responses.
 *
 * totalResponses: number of responses matching the team and clue filters.
 *
 * rejectionRatio: average number of submissions a team made on a clue up to and
 * including the first response marked correct, rounded to the nearest integer.
 * Team/clue pairs that were never marked correct are excluded. 0 means nothing
 * in the set has been solved.
 *
 * avgResponseTimeSeconds: mean whole seconds between when a clue was sent and
 * that team's next submission for the clue. Clue order 1 is sent when the hunt
 * is activated (`Hunt.start_date` is overwritten at activation). Each later clue
 * is sent when the previous clue is first marked correct, so that response's
 * `time_received` is the send time. Pairs with no derivable send time are
 * excluded. 0 means there was nothing to measure.
 */

export type AnalyticsResponse = {
  teamId: string;
  clueId: string;
  timeReceived: number;
  correct: boolean;
};

export type AnalyticsClue = {
  id: string;
  orderNumber: number;
};

export type AnalyticsSummaryInput = {
  responses: AnalyticsResponse[];
  clues: AnalyticsClue[];
  huntStartMs: number | null;
  /** When provided, including as an empty list, only these teams are measured. */
  teamIds?: readonly string[];
  /** When provided, including as an empty list, only these clues are measured. */
  clueIds?: readonly string[];
};

export type AnalyticsSummary = {
  totalResponses: number;
  rejectionRatio: number;
  avgResponseTimeSeconds: number;
};

const GRAPHQL_INT_MAX = 2_147_483_647;

const clampInt = (value: number) =>
  Math.max(0, Math.min(GRAPHQL_INT_MAX, Math.round(value)));

const usableResponses = (responses: AnalyticsResponse[]) =>
  responses.filter(
    (response) =>
      response.teamId.length > 0 &&
      response.clueId.length > 0 &&
      Number.isFinite(response.timeReceived)
  );

const groupByTeamAndClue = (responses: AnalyticsResponse[]) => {
  const groups = new Map<string, Map<string, AnalyticsResponse[]>>();

  for (const response of responses) {
    let byClue = groups.get(response.teamId);
    if (!byClue) {
      byClue = new Map();
      groups.set(response.teamId, byClue);
    }

    const group = byClue.get(response.clueId);
    if (group) group.push(response);
    else byClue.set(response.clueId, [response]);
  }

  return groups;
};

const rejectionRatio = (responses: AnalyticsResponse[]) => {
  const attempts: number[] = [];

  for (const byClue of groupByTeamAndClue(responses).values()) {
    for (const group of byClue.values()) {
      const sorted = [...group].sort(
        (left, right) => left.timeReceived - right.timeReceived
      );
      const correctIndex = sorted.findIndex((response) => response.correct);
      if (correctIndex >= 0) attempts.push(correctIndex + 1);
    }
  }

  if (!attempts.length) return 0;

  const average =
    attempts.reduce((sum, count) => sum + count, 0) / attempts.length;
  return clampInt(average);
};

const averageResponseTimeSeconds = ({
  measured,
  history,
  clues,
  huntStartMs,
}: {
  measured: AnalyticsResponse[];
  history: AnalyticsResponse[];
  clues: AnalyticsClue[];
  huntStartMs: number | null;
}) => {
  const orderByClueId = new Map<string, number>();
  const clueIdByOrder = new Map<number, string>();

  for (const clue of clues) {
    if (!orderByClueId.has(clue.id)) {
      orderByClueId.set(clue.id, clue.orderNumber);
    }
    if (!clueIdByOrder.has(clue.orderNumber)) {
      clueIdByOrder.set(clue.orderNumber, clue.id);
    }
  }

  const earliestCorrect = new Map<string, Map<string, number>>();
  for (const response of history) {
    if (!response.correct) continue;

    let byClue = earliestCorrect.get(response.teamId);
    if (!byClue) {
      byClue = new Map();
      earliestCorrect.set(response.teamId, byClue);
    }

    const previous = byClue.get(response.clueId);
    if (previous === undefined || response.timeReceived < previous) {
      byClue.set(response.clueId, response.timeReceived);
    }
  }

  const samples: number[] = [];

  for (const [teamId, byClue] of groupByTeamAndClue(measured)) {
    for (const [clueId, group] of byClue) {
      const order = orderByClueId.get(clueId);
      if (order === undefined) continue;

      let sentMs: number | null = null;
      if (order === 1) {
        sentMs = huntStartMs;
      } else {
        const previousClueId = clueIdByOrder.get(order - 1);
        sentMs = previousClueId
          ? (earliestCorrect.get(teamId)?.get(previousClueId) ?? null)
          : null;
      }

      if (sentMs === null) continue;

      let nextMs: number | null = null;
      for (const response of group) {
        if (response.timeReceived < sentMs) continue;
        if (nextMs === null || response.timeReceived < nextMs) {
          nextMs = response.timeReceived;
        }
      }

      if (nextMs === null) continue;
      samples.push((nextMs - sentMs) / 1000);
    }
  }

  if (!samples.length) return 0;

  const average =
    samples.reduce((sum, seconds) => sum + seconds, 0) / samples.length;
  return clampInt(average);
};

export const summarizeResults = ({
  responses,
  clues,
  huntStartMs,
  teamIds,
  clueIds,
}: AnalyticsSummaryInput): AnalyticsSummary => {
  const usable = usableResponses(responses);
  const teamSet = teamIds ? new Set(teamIds) : null;
  const clueSet = clueIds ? new Set(clueIds) : null;
  const inTeams = (response: AnalyticsResponse) =>
    !teamSet || teamSet.has(response.teamId);
  const measured = usable.filter(
    (response) =>
      inTeams(response) && (!clueSet || clueSet.has(response.clueId))
  );

  return {
    totalResponses: measured.length,
    rejectionRatio: rejectionRatio(measured),
    avgResponseTimeSeconds: averageResponseTimeSeconds({
      measured,
      history: usable.filter(inTeams),
      clues,
      huntStartMs:
        huntStartMs !== null && Number.isFinite(huntStartMs)
          ? huntStartMs
          : null,
    }),
  };
};
