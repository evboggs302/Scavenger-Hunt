import { useCallback } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { Box, Group, Stack, Tabs } from "@mantine/core";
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
    <Stack
      gap="md"
      w="100%"
      maw={1200}
      mx="auto"
      miw={0}
      flex={1}
      mih={0}
      style={{ minHeight: 0 }}
    >
      <Group
        justify="space-between"
        align="flex-end"
        wrap="wrap"
        w="100%"
        maw="100%"
        miw={0}
        style={{
          borderBottom: "1px solid var(--mantine-color-default-border)",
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
      <Box
        w="100%"
        maw="100%"
        miw={0}
        flex={1}
        mih={0}
        style={{ minHeight: 0, overflow: "auto" }}
      >
        <Outlet />
      </Box>
    </Stack>
  );
};
