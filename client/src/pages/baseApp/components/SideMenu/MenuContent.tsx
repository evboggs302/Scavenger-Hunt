import { useEffect, useState } from "react";
import { NavLink, Stack } from "@mantine/core";
import { useQuery } from "@apollo/client/react";
import { useLocation, useNavigate, useParams } from "react-router";
import {
  IconChevronDown,
  IconChevronUp,
  IconHome,
  IconPuzzle,
} from "@tabler/icons-react";
import { GetHuntsByUserIdDocument } from "@generated/graphql";
import { useToast } from "@lib/hooks/useToast";

export const MenuContent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { huntId } = useParams();
  const [toast] = useToast();
  const [isHuntsOpen, setHuntsOpen] = useState(true);

  const navigateHome = () => navigate("/app");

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
      <NavLink
        key={hunt._id}
        label={hunt.name}
        active={huntId === hunt._id}
        onClick={() => {
          navigate(`hunt/${hunt._id}`, { relative: "path" });
        }}
      />
    );
  });

  return (
    <Stack gap={0} p="xs" style={{ flexGrow: 1 }}>
      <NavLink
        data-testid="home-menu-button"
        label="Home"
        leftSection={<IconHome size={18} />}
        active={location.pathname === "default"}
        onClick={navigateHome}
      />
      <NavLink
        label="Your hunts"
        leftSection={<IconPuzzle size={18} />}
        opened={isHuntsOpen}
        onChange={setHuntsOpen}
        childrenOffset={28}
        disableRightSectionRotation
        rightSection={
          isHuntsOpen ? (
            <IconChevronUp size={16} />
          ) : (
            <IconChevronDown size={16} />
          )
        }
      >
        {mappedHunts}
      </NavLink>
    </Stack>
  );
};
