import { type ComponentPropsWithRef, forwardRef } from "react";
import styled from "@emotion/styled";

const StyledCardList = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
`;

export const CardList = forwardRef<
  HTMLDivElement,
  ComponentPropsWithRef<"div">
>(({ style, children, ...props }, ref) => (
  <StyledCardList ref={ref} {...props} style={style}>
    {children}
  </StyledCardList>
));

CardList.displayName = "CardList";
