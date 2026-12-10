import { Box, Loader } from "@mantine/core";

export const CircularLoading = () => {
  return (
    <Box
      data-testid="circular-loading"
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Loader type="oval" />
    </Box>
  );
};
