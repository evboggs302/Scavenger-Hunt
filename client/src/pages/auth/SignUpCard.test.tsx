import { HttpResponse, graphql } from "msw";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EmailExistsDocument } from "@generated/graphql";
import { renderWrapper } from "@test/renderWrapper";
import { testServer } from "@test/testServer";
import { SignUpCard } from "./SignUpCard";

vi.mock("@apolloClient/webSocketLink", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@apolloClient/webSocketLink")>();
  return {
    ...actual,
    restartWebSocket: vi.fn(),
  };
});

const emailAvailable = graphql.query(EmailExistsDocument, () => {
  return HttpResponse.json({
    data: { emailExists: false },
  });
});

const fillValidRegistration = async (
  user: ReturnType<typeof userEvent.setup>
) => {
  await user.type(screen.getByTestId("register-firstname"), "Ada");
  await user.type(screen.getByTestId("register-lastname"), "Lovelace");
  await user.type(screen.getByTestId("register-email"), "ada@example.com");
  await user.type(screen.getByTestId("register-username"), "organizer");
  await user.type(screen.getByTestId("register-password"), "supersecret12");
  await user.tab();
};

describe("SignUpCard", () => {
  beforeEach(() => {
    testServer.use(emailAvailable);
  });

  it("shows a validation error and keeps submit disabled", async () => {
    const user = userEvent.setup();
    await renderWrapper(<SignUpCard />);

    await user.type(screen.getByTestId("register-firstname"), "Al");
    await user.tab();

    expect(
      await screen.findByText("This field requires at least 3 characters.")
    ).toBeInTheDocument();
    expect(screen.getByTestId("register-submit")).toBeDisabled();
  });

  it("submits a valid registration", async () => {
    const user = userEvent.setup();
    await renderWrapper(<SignUpCard />);

    await fillValidRegistration(user);

    const submit = screen.getByTestId("register-submit");
    await waitFor(() => expect(submit).toBeEnabled());
    await user.click(submit);

    await waitFor(() => {
      expect(screen.queryByTestId("register-title")).not.toBeInTheDocument();
    });
  });
});
