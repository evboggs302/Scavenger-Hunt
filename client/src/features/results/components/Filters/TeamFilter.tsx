import { Controller } from "react-hook-form";
import { Box, MultiSelect } from "@mantine/core";
import { useHuntContext } from "@lib/context/HuntContext";
import { useFiltersFormContext } from "@features/results/hooks/useFiltersFormContext";
import { FilterMeuItem } from "./FilterMenuItem";

const MENU_MAX_HEIGHT = 48 * 8 + 8;

export const TeamFilter: React.FC = () => {
  const { data } = useHuntContext();
  const { control } = useFiltersFormContext();
  const teams = data?.hunt.teams?.filter((tm) => !!tm) || [];

  return (
    <Box w={300} m={8}>
      <Controller
        control={control}
        name="teamFilter"
        render={({ field }) => (
          <MultiSelect
            label="Teams"
            aria-label="Filter by team"
            data={teams.map(({ _id, members }) => ({
              value: _id,
              label: members.join(", "),
            }))}
            value={field.value ?? []}
            onChange={field.onChange}
            onBlur={field.onBlur}
            maxDropdownHeight={MENU_MAX_HEIGHT}
            comboboxProps={{ width: 250, position: "bottom-start" }}
            withCheckIcon={false}
            renderOption={({ option, checked }) => (
              <FilterMeuItem itemText={option.label} isChecked={!!checked} />
            )}
          />
        )}
      />
    </Box>
  );
};
