import type { Meta, StoryObj } from "@storybook/react";
import { Group } from "@mantine/core";
import { CreateTeamsButton } from "../components/CreateTeamsButton";
import { DeleteAllTeamsButton } from "../components/DeleteAllTeamsButton";

const Component = () => (
  <Group justify="flex-end">
    <CreateTeamsButton />
    <DeleteAllTeamsButton />
  </Group>
);

const meta: Meta<typeof Component> = {
  title: "Components/Teams",
  component: Component,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Component>;

export const ManageTeamsButtons: Story = {};
