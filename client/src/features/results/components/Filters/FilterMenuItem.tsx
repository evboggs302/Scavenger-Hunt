import { Checkbox, Group, Text } from "@mantine/core";

type FilterMenuItemProps = {
  isChecked: boolean;
  itemText: string;
};

export const FilterMeuItem: React.FC<FilterMenuItemProps> = ({
  isChecked,
  itemText,
}) => {
  return (
    <Group gap="sm" wrap="nowrap">
      <Checkbox.Indicator checked={isChecked} />
      <Text size="sm">{itemText}</Text>
    </Group>
  );
};
