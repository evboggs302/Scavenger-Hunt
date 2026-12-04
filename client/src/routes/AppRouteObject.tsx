import { Navigate } from "react-router";
import { ErrorBoundary } from "react-error-boundary";
import { ErrorFallback } from "@lib/components/ErrorFallback/ErrorFallback";
import { BaseApp } from "@pages/baseApp/components/BaseApp";
import { HomePage } from "@pages/home/components/HomePage";
import { catchallRouteToParent } from "./catchAllRoutes/catchallRouteToParent";
import { HuntDashboardRouteObject } from "./HuntDashboardRouteObject";
import Box from "@mui/material/Box";
import { SettingsPage } from "@pages/settings/SettingsPage";
import { AccountsPage } from "@pages/account/components/AccountsPage";
import {
  UserQryContextProvider,
  useUserContext,
} from "@lib/context/UserContext";

const AuthenticatedApp = () => {
  const { data, loading, error } = useUserContext();

  if (loading && !data?.user) {
    return null;
  }

  if (error || !data?.user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <ErrorBoundary
      fallbackRender={(fallbackProps) => (
        <ErrorFallback
          {...fallbackProps}
          message="There was a problem rendering the child app."
        />
      )}
    >
      <BaseApp />
    </ErrorBoundary>
  );
};

const ProtectedBaseApp = () => (
  <UserQryContextProvider>
    <AuthenticatedApp />
  </UserQryContextProvider>
);

export const AppRouteObject = {
  path: "app",
  element: <ProtectedBaseApp />,
  children: [
    {
      index: true,
      element: <HomePage />,
    },
    {
      path: "account",
      element: <AccountsPage />,
      children: [catchallRouteToParent],
    },
    {
      path: "profile",
      element: <Box>Profile</Box>,
      children: [catchallRouteToParent],
    },
    {
      path: "settings",
      element: <SettingsPage />,
      children: [catchallRouteToParent],
    },
    HuntDashboardRouteObject,
    catchallRouteToParent,
  ],
};
