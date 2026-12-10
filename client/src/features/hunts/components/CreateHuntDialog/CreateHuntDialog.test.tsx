import { renderWrapper } from "@test/renderWrapper";
import { act } from "@testing-library/react";
import { fireEvent, screen, waitFor } from "@testing-library/dom";
import { CreateHuntDialog } from "./CreateHuntDialog";
import { useCreateHuntMutation } from "../../hooks/useCreateHuntMutation";
import dayjs from "dayjs";
import type { ApolloClient } from "@apollo/client";
import type { CreateHuntFormSchema } from "./useCreateHuntResolver";

const mockedCreate = vi.fn<(args: CreateHuntFormSchema) => Promise<void>>();
vi.mock("../../hooks/useCreateHuntMutation");

const chooseAnotherDay = async (testId: string) => {
  const picker = screen.getByTestId(testId);
  const before = picker.textContent;
  fireEvent.click(picker);
  const days = await screen.findAllByRole("button", {
    name: /^\d{1,2} [A-Za-z]+ \d{4}$/,
  });
  const nextDay = days.find(
    (day) =>
      !day.hasAttribute("disabled") &&
      day.getAttribute("data-selected") !== "true"
  );
  expect(nextDay).toBeTruthy();
  fireEvent.click(nextDay!);
  expect(picker.textContent).not.toBe(before);
  expect(picker.textContent).toMatch(/\d{2}\/\d{2}\/\d{4} \d{2}:\d{2} [AP]M/);
};

const mockedCreateResponse = {
  loading: false,
  error: undefined,
  data: undefined,
  called: false,
  client: {} as ApolloClient,
  reset: function (): void {
    throw new Error("Function not implemented.");
  },
};

describe("CreateHuntDialog", () => {
  const { getByRole, getByTestId, getByText } = screen;

  const handleCloseMock = vi.fn();
  const huntName: string = "Test hunt name";
  const recallMsg: string = "Hunt recall message";

  beforeEach(async () => {
    vi.mocked(useCreateHuntMutation).mockReturnValue([
      mockedCreate,
      mockedCreateResponse,
    ]);

    await renderWrapper(<CreateHuntDialog handleClose={handleCloseMock} />);
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it("renders correctly", async () => {
    expect(getByTestId("create-hunt-title")).toBeInTheDocument();
  });

  it("cancels create", async () => {
    const cancelBtn = getByRole("button", { name: "Cancel" });
    fireEvent.click(cancelBtn);
    expect(handleCloseMock).toBeCalledTimes(1);
  });

  it("confirms create button is disabled before filling form", async () => {
    const createBtn = getByRole("button", { name: "Create Hunt" });
    expect(createBtn).toBeDisabled();
  });

  describe("Name field", () => {
    it("DEFAULT", async () => {
      const input = getByTestId("create-hunt-name");
      expect(input).toBeInTheDocument();

      expect(input).toHaveValue("");
    });

    it("VALID", async () => {
      const input = getByTestId("create-hunt-name");
      expect(input).toBeInTheDocument();

      fireEvent.input(input, { target: { value: huntName } });
      expect(input).toHaveValue(huntName);
    });

    it("INVALID", async () => {
      const input = getByTestId("create-hunt-name");
      expect(input).toBeInTheDocument();

      await act(async () => {
        input.focus();
      });
      expect(input).toHaveFocus();

      await act(async () => {
        input.blur();
      });
      expect(input).toBeInvalid();
      expect(getByText("A valid name is required.")).toBeInTheDocument();
    });
  });

  describe("Start date field", () => {
    it("DEFAULT", async () => {
      const checkbox = getByTestId("create-hunt-multiple-days");
      expect(checkbox).toBeInTheDocument();
      expect(checkbox).not.toBeChecked();

      const today = dayjs().format("MM/DD/YYYY");
      const startDatePicker = getByTestId("create-hunt-start");
      expect(startDatePicker).toHaveTextContent(today);
      expect(startDatePicker).toHaveTextContent(/\d{2}:\d{2} [AP]M/);
    });

    it("VALID", async () => {
      const checkbox = getByTestId("create-hunt-multiple-days");
      expect(checkbox).toBeInTheDocument();
      expect(checkbox).not.toBeChecked();

      await chooseAnotherDay("create-hunt-start");
    });

    it("INVALID", async () => {
      const checkbox = getByTestId("create-hunt-multiple-days");
      expect(checkbox).toBeInTheDocument();
      expect(checkbox).not.toBeChecked();

      const startDatePicker = getByTestId("create-hunt-start");
      const before = startDatePicker.textContent;
      fireEvent.click(startDatePicker);
      const pastDay = await screen.findByRole("button", {
        name: dayjs().subtract(2, "days").format("D MMMM YYYY"),
      });
      expect(pastDay).toBeDisabled();
      expect(startDatePicker).toHaveTextContent(before ?? "");
    });
  });

  describe("End date field", () => {
    it("DEFAULT", async () => {
      const checkbox = getByTestId("create-hunt-multiple-days");
      expect(checkbox).toBeInTheDocument();

      fireEvent.click(checkbox);
      expect(checkbox).toBeChecked();

      const tomorrow = dayjs().add(1, "day").format("MM/DD/YYYY");
      const endDatePicker = getByTestId("create-hunt-end");
      expect(endDatePicker).toBeInTheDocument();
      expect(endDatePicker).toHaveTextContent(tomorrow);
      expect(endDatePicker).toHaveTextContent(/\d{2}:\d{2} [AP]M/);
    });

    it("VALID", async () => {
      const checkbox = getByTestId("create-hunt-multiple-days");
      expect(checkbox).toBeInTheDocument();

      fireEvent.click(checkbox);
      expect(checkbox).toBeChecked();

      expect(getByTestId("create-hunt-end")).toBeInTheDocument();
      await chooseAnotherDay("create-hunt-end");
    });

    it("INVALID", async () => {
      const checkbox = getByTestId("create-hunt-multiple-days");
      expect(checkbox).toBeInTheDocument();

      fireEvent.click(checkbox);
      expect(checkbox).toBeChecked();

      const endDatePicker = getByTestId("create-hunt-end");
      const before = endDatePicker.textContent;
      fireEvent.click(endDatePicker);
      const pastDay = await screen.findByRole("button", {
        name: dayjs().subtract(1, "day").format("D MMMM YYYY"),
      });
      expect(pastDay).toBeDisabled();
      expect(endDatePicker).toHaveTextContent(before ?? "");
    });
  });

  describe("Recall message field", () => {
    it("DEFAULT", async () => {
      const input = getByTestId("create-hunt-recall-message");
      expect(input).toBeInTheDocument();

      expect(input).toHaveValue("");
    });

    it("VALID", async () => {
      const input = getByTestId("create-hunt-recall-message");
      expect(input).toBeInTheDocument();

      fireEvent.input(input, { target: { value: recallMsg } });
      expect(input).toHaveValue(recallMsg);
    });

    it("INVALID", async () => {
      const input = getByTestId("create-hunt-recall-message");
      expect(input).toBeInTheDocument();

      fireEvent.input(input, { target: { value: 123 } });
      await act(async () => {
        input.focus();
      });
      expect(input).toHaveFocus();

      await act(async () => {
        input.blur();
      });
      expect(input).toBeInvalid();
      expect(
        getByText("A valid recall message is required.")
      ).toBeInTheDocument();
    });
  });

  describe("Completed form", () => {
    beforeEach(async () => {
      // FILL FORM VALUES
      fireEvent.click(getByTestId("create-hunt-multiple-days"));
      const nameInput = getByTestId("create-hunt-name");
      await act(async () => {
        fireEvent.input(nameInput, {
          target: { value: huntName },
        });
        nameInput.focus();
      });

      const recallInput = getByTestId("create-hunt-recall-message");
      await act(async () => {
        fireEvent.input(recallInput, {
          target: { value: recallMsg },
        });
        recallInput.focus();
      });

      await chooseAnotherDay("create-hunt-start");
      await chooseAnotherDay("create-hunt-end");
    });

    it("submit is fired", async () => {
      // TEST FORM ACTIONS
      const confirmBtn = getByRole("button", { name: "Create Hunt" });
      expect(confirmBtn).not.toBeDisabled();
      fireEvent.submit(confirmBtn);
      await waitFor(() => {
        expect(mockedCreate).toHaveBeenCalled();
        expect(handleCloseMock).toBeCalledTimes(1);
      });
    });
  });
});
