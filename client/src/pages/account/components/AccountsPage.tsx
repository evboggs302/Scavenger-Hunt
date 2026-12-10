import { Box, Title } from "@mantine/core";
import { AccountsPageContent } from "./AccountsPageContent";

export const AccountsPage = () => {
  return (
    <Box style={{ flexGrow: 1, width: "100%", height: "100%" }}>
      <Title order={3}>Accounts Page</Title>
      <AccountsPageContent />
    </Box>
  );
};
