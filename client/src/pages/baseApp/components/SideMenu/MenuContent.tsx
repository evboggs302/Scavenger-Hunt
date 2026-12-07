import { useCallback, useEffect, useState } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ExtensionRoundedIcon from "@mui/icons-material/ExtensionRounded";
import { useLocation, useNavigate, useParams } from "react-router";
import { GetHuntsByUserIdDocument } from "@generated/graphql";
import { useQuery } from "@apollo/client/react";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import Collapse from "@mui/material/Collapse";
import Box from "@mui/material/Box";
import { useToast } from "@lib/hooks/useToast";

export const MenuContent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { huntId } = useParams();
  const [toast] = useToast();
  const [isHuntsOpen, setHuntsOpen] = useState(true);

  const navigateHome = () => navigate("/app");

  const handleHuntsClick = useCallback(
    () => setHuntsOpen(!isHuntsOpen),
    [isHuntsOpen, setHuntsOpen]
  );

  const { data, error } = useQuery(GetHuntsByUserIdDocument, {
    fetchPolicy: "cache-and-network",
    pollInterval: 30000,
  });

  useEffect(() => {
    if (error) {
      toast({
        variant: "error",
        message: "Unable to load hunts at the moment. Will try again soon.",
      });
    }
  }, [error, toast]);

  const mappedHunts = data?.hunts?.map((hunt) => {
    if (!hunt) return null;

    return (
      <Box key={hunt._id} sx={{ pl: 3 }}>
        <ListItemButton
          selected={huntId === hunt._id}
          onClick={() => {
            navigate(`hunt/${hunt._id}`, { relative: "path" });
          }}
        >
          <ListItemText primary={hunt.name} />
        </ListItemButton>
      </Box>
    );
  });

  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: "space-between" }}>
      <List dense>
        <ListItem disablePadding sx={{ display: "block" }}>
          <ListItemButton
            data-testid="home-menu-button"
            selected={location.pathname === "default"}
            onClick={navigateHome}
          >
            <ListItemIcon>{<HomeRoundedIcon />}</ListItemIcon>
            <ListItemText primary="Home" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding sx={{ display: "block" }}>
          <ListItemButton onClick={handleHuntsClick}>
            <ListItemIcon>{<ExtensionRoundedIcon />}</ListItemIcon>
            <ListItemText primary="Your hunts" />
            {isHuntsOpen ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={isHuntsOpen} timeout="auto" unmountOnExit>
            {mappedHunts}
          </Collapse>
        </ListItem>
      </List>
    </Stack>
  );
};
