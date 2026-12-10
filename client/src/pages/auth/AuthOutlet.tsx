import { Outlet } from "react-router";
import styled from "@emotion/styled";
import { AuthSidePanel } from "./AuthSidePanel";

const StyledContainer = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: 100dvh;
  max-height: 100dvh;
  overflow: hidden;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const Pane = styled.div`
  flex: 1 1 0;
  min-width: 0;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

export const AuthOutlet = () => {
  return (
    <StyledContainer>
      <Pane>
        <AuthSidePanel />
      </Pane>
      <Pane>
        <Outlet />
      </Pane>
    </StyledContainer>
  );
};
