import type { Meta, StoryObj } from "@storybook/react";
import { ResultsPage as Component } from "./ResultsPage";

const meta: Meta<typeof Component> = {
  title: "Pages/Results Page",
  component: Component,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Component>;

export const ResultsPage: Story = {};
