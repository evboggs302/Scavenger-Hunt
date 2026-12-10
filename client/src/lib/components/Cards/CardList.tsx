import { type ComponentPropsWithRef, forwardRef } from "react";
import styled from "@emotion/styled";

const StyledCardList = styled.div`
  display: flex;
  flex-flow: row wrap;
  align-items: flex-start;
  align-content: flex-start;
  gap: 16px;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;

  & > * {
    flex: 0 0 auto;
    width: max-content;
    max-width: 100%;
    min-width: 0;
  }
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
