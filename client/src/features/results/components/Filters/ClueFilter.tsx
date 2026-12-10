import { Controller } from "react-hook-form";
import { useClueContext } from "@lib/context/ClueContext";
import { Box, MultiSelect } from "@mantine/core";
import { useFiltersFormContext } from "@features/results/hooks/useFiltersFormContext";
import { FilterMeuItem } from "./FilterMenuItem";

const MENU_MAX_HEIGHT = 48 * 8 + 8;

export const ClueFilter: React.FC = () => {
  const { data } = useClueContext();
  const { control } = useFiltersFormContext();
  const clues = data?.clues?.filter((clu) => !!clu) || [];

  return (
    <Box w={300} m={8}>
      <Controller
        control={control}
        name="clueFilter"
        render={({ field }) => (
          <MultiSelect
            label="Clues"
            aria-label="Filter by clue"
            data={clues.map(({ _id, description }) => ({
              value: _id,
              label: description,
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
