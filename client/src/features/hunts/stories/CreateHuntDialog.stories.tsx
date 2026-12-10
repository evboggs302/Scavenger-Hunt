import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "@mantine/core";
import { CreateHuntDialog as Component } from "../components/CreateHuntDialog/CreateHuntDialog";

const meta: Meta = {
  title: "Components/Hunts",
  component: Component,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<typeof Component>;

export const CreateHuntDialog: Story = {
  render: () => {
    const [open, setOpen] = useState(true);

    const handleOpen = () => setOpen(!open);

    return (
      <>
        <Button variant="outline" onClick={handleOpen}>
          Open Dialog
        </Button>
        {open && <Component handleClose={handleOpen} />}
      </>
    );
  },
};
