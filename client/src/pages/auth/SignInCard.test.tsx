import { HttpResponse, graphql } from "msw";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginUserDocument } from "@generated/graphql";
import { renderWrapper } from "@test/renderWrapper";
import { testServer } from "@test/testServer";
import { SignInCard } from "./SignInCard";

vi.mock("@apolloClient/webSocketLink", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@apolloClient/webSocketLink")>();
  return {
    ...actual,
    restartWebSocket: vi.fn(),
  };
});

const fillValidLogin = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByTestId("login-username"), "validuser");
  await user.type(screen.getByTestId("login-password"), "validpassword1");
  await user.tab();
};

describe("SignInCard", () => {
  it("shows a validation error and keeps submit disabled", async () => {
    const user = userEvent.setup();
    await renderWrapper(<SignInCard />);

    await user.type(screen.getByTestId("login-username"), "short");
    await user.tab();

    expect(
      await screen.findByText("A valid username is required.")
    ).toBeInTheDocument();
    expect(screen.getByTestId("login-submit")).toBeDisabled();
  });

  it("submits valid credentials", async () => {
    const user = userEvent.setup();
    let signedIn = false;
    testServer.use(
      graphql.mutation(LoginUserDocument, () => {
        signedIn = true;
        return HttpResponse.json({
          data: {
            login: {
              __typename: "AuthPayload" as const,
              _id: "abc123def456",
              success: true,
            },
          },
        });
      })
    );
    await renderWrapper(<SignInCard />);

    await fillValidLogin(user);

    const submit = screen.getByTestId("login-submit");
    await waitFor(() => expect(submit).toBeEnabled());
    await user.click(submit);

    await waitFor(() => {
      expect(signedIn).toBe(true);
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByTestId("login-title")).toBeInTheDocument();
  });

  it("shows an alert when sign in fails", async () => {
    testServer.use(
      graphql.mutation(LoginUserDocument, () => {
        return HttpResponse.json({
          errors: [{ message: "Invalid credentials" }],
        });
      })
    );

    const user = userEvent.setup();
    await renderWrapper(<SignInCard />);
    await fillValidLogin(user);

    const submit = screen.getByTestId("login-submit");
    await waitFor(() => expect(submit).toBeEnabled());
    await user.click(submit);

    expect(await screen.findByText(/Invalid credentials/)).toBeInTheDocument();
    expect(screen.getByTestId("login-title")).toBeInTheDocument();
  });
});
