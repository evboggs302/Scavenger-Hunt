import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { ActionIcon, Indicator } from "@mantine/core";

export type MenuButtonProps = ComponentPropsWithoutRef<"button"> & {
  showBadge?: boolean;
};

export const MenuButton = forwardRef<HTMLButtonElement, MenuButtonProps>(
  ({ showBadge = false, children, ...props }, ref) => {
    const button = (
      <ActionIcon variant="subtle" size="md" {...props} ref={ref} type="button">
        {children}
      </ActionIcon>
    );

    if (!showBadge) {
      return button;
    }

    return (
      <Indicator color="red" position="top-end" size={8} offset={4}>
        {button}
      </Indicator>
    );
  }
);

MenuButton.displayName = "MenuButton";
