import { useCallback } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { Box, Group, Tabs } from "@mantine/core";
import { useResponseCount } from "@features/responses/hooks/useResponseCount";
import { useHuntFragment } from "@lib/hooks/useHuntFragment";
import { HuntManagementButtons } from "@features/hunts/components/HuntManagementButtons";
import { shouldDisableResultsTab } from "./results/shouldDisableResultsTab";

export const HuntPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const {
    count: resCount,
    loading: resLoading,
    error: resError,
  } = useResponseCount();
  const { hunt, complete } = useHuntFragment();

  let location: "" | "clues" | "teams" | "responses" | "results";
  switch (true) {
    case pathname.includes("clues"): {
      location = "clues";
      break;
    }
    case pathname.includes("teams"): {
      location = "teams";
      break;
    }
    case pathname.includes("responses"): {
      location = "responses";
      break;
    }
    case pathname.includes("results"): {
      location = "results";
      break;
    }
    default: {
      location = "";
      break;
    }
  }

  const handleChange = useCallback(
    (value: string | null) => {
      if (value === null) return;
      navigate(value === "info" ? "" : value, { relative: "path" });
    },
    [navigate]
  );

  const isResponseTabDisabled =
    !hunt.is_active && (resCount === 0 || resLoading || !!resError);

  const isResultsTabDisabled = shouldDisableResultsTab({
    huntLoaded: complete,
    isActive: !!hunt?.is_active,
    markedComplete: !!hunt?.marked_complete,
    responseCount: resCount,
    countLoading: resLoading,
    countFailed: !!resError,
  });

  return (
    <>
      <Group
        justify="space-between"
        align="flex-end"
        wrap="nowrap"
        style={{
          borderBottom: "1px solid var(--mantine-color-default-border)",
          width: "100%",
        }}
      >
        <Tabs
          value={location === "" ? "info" : location}
          onChange={handleChange}
        >
          <Tabs.List aria-label="hunt tabs">
            <Tabs.Tab value="info">Info</Tabs.Tab>
            <Tabs.Tab value="clues">Clues</Tabs.Tab>
            <Tabs.Tab value="teams">Teams</Tabs.Tab>
            <Tabs.Tab value="responses" disabled={isResponseTabDisabled}>
              Responses
            </Tabs.Tab>
            <Tabs.Tab value="results" disabled={isResultsTabDisabled}>
              Results
            </Tabs.Tab>
          </Tabs.List>
        </Tabs>
        <HuntManagementButtons />
      </Group>
      <Box style={{ flexGrow: 1, width: "100%", height: "100%" }}>
        <Outlet />
      </Box>
    </>
  );
};
