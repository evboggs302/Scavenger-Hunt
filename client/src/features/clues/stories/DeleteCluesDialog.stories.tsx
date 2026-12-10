import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "@mantine/core";
import { DeleteAllCluesDialog as Component } from "../components/DeleteCluesDialog/DeleteAllCluesDialog";

const meta: Meta = {
  title: "Components/Clues",
  component: Component,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Component>;

export const DeleteAllCluesDialog: Story = {
  render: () => {
    const [open, setOpen] = useState(false);

    const handleOpen = () => setOpen(!open);

    return (
      <>
        <Button type="button" variant="outline" onClick={handleOpen}>
          Open Dialog
        </Button>
        {open && <Component handleClose={handleOpen} />}
      </>
    );
  },
};
