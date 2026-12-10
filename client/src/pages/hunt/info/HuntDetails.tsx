import { Navigate } from "react-router";
import dayjs from "dayjs";
import { IconCheck, IconCircleFilled } from "@tabler/icons-react";
import { Paper, Stack, Table } from "@mantine/core";
import { useHuntContext } from "@lib/context/HuntContext";
import { CluesPreview } from "./CluesPreview";
import { TeamsPreview } from "./TeamsPreview";
import { TryAgainAlert } from "@lib/components/Alerts/TryAgainAlert";
import { ResponsesPreview } from "./ResponsesPreview";
import { UpdateHuntButton } from "@features/hunts/components/UpdateHuntDialog/UpdateHuntButton";
import { CircularLoading } from "@lib/components/Loading/CircularLoading";
import { DateTableCell } from "@lib/components/Table/DateTableCell";

export const HuntDetails = () => {
  const { data, loading, error } = useHuntContext();

  if (loading) {
    return <CircularLoading />;
  }

  if (error) {
    return <TryAgainAlert message="There was a problem retriving your hunt." />;
  }

  if (!data?.hunt) {
    return <Navigate to="dashboard" replace />;
  }

  const {
    _id,
    name,
    created_date,
    start_date,
    end_date,
    is_active,
    recall_message,
    marked_complete,
    twilio_number,
  } = data.hunt;

  const isInPast = dayjs().isAfter(dayjs(end_date).add(1, "day"));

  return (
    <Stack align="center" gap="md">
      <Stack align="center" w="100%">
        {!marked_complete && !is_active && <UpdateHuntButton />}
        <Paper
          withBorder
          shadow="xs"
          style={{ width: "100%", maxWidth: 1200, minWidth: 0 }}
        >
          <Table.ScrollContainer minWidth={650}>
            <Table aria-label="hunt details table">
              <Table.Thead>
                <Table.Tr>
                  <Table.Th style={{ maxWidth: 220 }}>Name</Table.Th>
                  <DateTableCell>Created date</DateTableCell>
                  {isInPast || marked_complete ? (
                    <DateTableCell>Ended on</DateTableCell>
                  ) : (
                    <>
                      <DateTableCell>Start date</DateTableCell>
                      <DateTableCell>End date</DateTableCell>
                    </>
                  )}
                  <Table.Th>Completed</Table.Th>
                  <Table.Th>Is active</Table.Th>
                  {is_active && <Table.Th>Sending phone number</Table.Th>}
                  <Table.Th>Recall message</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                <Table.Tr key={_id}>
                  <Table.Td>{name}</Table.Td>
                  <Table.Td>{dayjs(created_date).format("LL")}</Table.Td>
                  {isInPast || marked_complete ? (
                    <Table.Td>{dayjs(end_date).format("LL")}</Table.Td>
                  ) : (
                    <>
                      <Table.Td>{dayjs(start_date).format("LL")}</Table.Td>
                      <Table.Td>{dayjs(end_date).format("LL")}</Table.Td>
                    </>
                  )}
                  <Table.Td>
                    {marked_complete ? (
                      <IconCheck
                        size={18}
                        color="var(--mantine-color-green-6)"
                      />
                    ) : (
                      "---"
                    )}
                  </Table.Td>
                  <Table.Td>
                    {is_active ? (
                      <IconCircleFilled size={14} color="orange" />
                    ) : (
                      "---"
                    )}
                  </Table.Td>
                  {is_active && <Table.Td>{twilio_number}</Table.Td>}
                  <Table.Td>{recall_message}</Table.Td>
                </Table.Tr>
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Paper>
      </Stack>
      <CluesPreview />
      <TeamsPreview />
      <ResponsesPreview />
    </Stack>
  );
};
