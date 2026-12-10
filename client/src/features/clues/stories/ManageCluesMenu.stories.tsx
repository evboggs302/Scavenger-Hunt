import type { Meta, StoryObj } from "@storybook/react";
import { Group } from "@mantine/core";
import { CreateCluesButton } from "../components/CreateCluesButton";
import { DeleteAllCluesButton } from "../components/DeleteAllCluesButton";

const Component = () => (
  <Group justify="flex-end">
    <CreateCluesButton />
    <DeleteAllCluesButton />
  </Group>
);

const meta: Meta<typeof Component> = {
  title: "Components/Clues",
  component: Component,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Component>;

export const ManageCluesButtons: Story = {};
