import { renderWrapper } from "@test/renderWrapper";
import { act } from "@testing-library/react";
import { fireEvent, screen, waitFor } from "@testing-library/dom";
import { UpdateHuntDialog } from "./UpdateHuntDialog";
import { useUpdateHuntMutation } from "../../hooks/useUpdateHuntMutation";
import type { ApolloClient } from "@apollo/client";
import type { UpdateHuntFormSchema } from "./useUpdateHuntResolver";

const mockedCreate = vi.fn<(args: UpdateHuntFormSchema) => Promise<void>>();
vi.mock("../../hooks/useUpdateHuntMutation");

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

describe("UpdateHuntDialog", () => {
  const { getByRole, getByTestId, getByText } = screen;

  const handleCloseMock = vi.fn();
  const huntName: string = "NEW test hunt name";
  const recallMsg: string = "NEW recall message";

  beforeEach(async () => {
    vi.mocked(useUpdateHuntMutation).mockReturnValue([
      mockedCreate,
      mockedCreateResponse,
    ]);

    await renderWrapper(<UpdateHuntDialog handleClose={handleCloseMock} />);
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it("renders correctly", async () => {
    expect(getByTestId("update-hunt-title")).toBeInTheDocument();
  });

  it("cancels update", async () => {
    const cancelBtn = getByRole("button", { name: "Cancel" });
    fireEvent.click(cancelBtn);
    expect(handleCloseMock).toBeCalledTimes(1);
  });

  it("confirms update button is disabled before filling form", async () => {
    const updateBtn = getByRole("button", { name: "Update Hunt" });
    expect(updateBtn).toBeDisabled();
  });

  describe("Name field", () => {
    it("DEFAULT", async () => {
      const input = getByTestId("update-hunt-name");
      expect(input).toBeInTheDocument();
      expect(input).toHaveValue();
    });

    it("VALID", async () => {
      const input = getByTestId("update-hunt-name");
      expect(input).toBeInTheDocument();

      const originalValue = input.getAttribute("value");
      await act(async () => {
        fireEvent.input(input, { target: { value: huntName } });
      });
      expect(input).not.toHaveValue(originalValue);
      expect(input).toHaveValue(huntName);
    });

    it("INVALID - empty", async () => {
      const input = getByTestId("update-hunt-name");
      expect(input).toBeInTheDocument();

      await act(async () => {
        input.focus();
      });
      expect(input).toHaveFocus();

      await act(async () => {
        fireEvent.input(input, { target: { value: "" } });
        input.blur();
      });
      expect(input).toBeInvalid();
      expect(getByText("A valid name is required.")).toBeInTheDocument();
    });

    it("INVALID - value", async () => {
      const input = getByTestId("update-hunt-name");
      expect(input).toBeInTheDocument();

      await act(async () => {
        input.focus();
      });
      expect(input).toHaveFocus();

      await act(async () => {
        fireEvent.input(input, { target: { value: 123 } });
        input.blur();
      });
      expect(input).toBeInvalid();
      expect(getByText("A valid name is required.")).toBeInTheDocument();
    });
  });

  describe("Start date field", () => {
    it("DEFAULT", async () => {
      const checkbox = getByTestId("update-hunt-multiple-days");
      expect(checkbox).toBeInTheDocument();
      expect(checkbox).toBeChecked();

      const startDatePicker = getByTestId("update-hunt-start");
      expect(startDatePicker).toHaveTextContent(
        /\d{2}\/\d{2}\/\d{4} \d{2}:\d{2} [AP]M/
      );
    });

    it("VALID - change", async () => {
      await chooseAnotherDay("update-hunt-start");
    });

    it("VALID - single date only", async () => {
      const checkbox = getByTestId("update-hunt-multiple-days");
      expect(checkbox).toBeInTheDocument();

      const endDatePicker = getByTestId("update-hunt-end");
      expect(endDatePicker).toBeInTheDocument();

      await act(async () => {
        fireEvent.click(checkbox);
      });

      expect(checkbox).not.toBeChecked();
      expect(endDatePicker).not.toBeInTheDocument();

      await chooseAnotherDay("update-hunt-start");
    });

    it("shows a formatted date-time", async () => {
      const startDatePicker = getByTestId("update-hunt-start");
      expect(startDatePicker).toHaveTextContent(
        /\d{2}\/\d{2}\/\d{4} \d{2}:\d{2} [AP]M/
      );
    });
  });

  describe("End date field", () => {
    it("DEFAULT", async () => {
      const endDatePicker = getByTestId("update-hunt-end");
      expect(endDatePicker).toBeInTheDocument();
      expect(endDatePicker).toHaveTextContent(
        /\d{2}\/\d{2}\/\d{4} \d{2}:\d{2} [AP]M/
      );
    });

    it("VALID", async () => {
      const endDatePicker = getByTestId("update-hunt-end");
      expect(endDatePicker).toBeInTheDocument();
      await chooseAnotherDay("update-hunt-end");
    });

    it("shows a formatted date-time", async () => {
      const endDatePicker = getByTestId("update-hunt-end");
      expect(endDatePicker).toHaveTextContent(
        /\d{2}\/\d{2}\/\d{4} \d{2}:\d{2} [AP]M/
      );
    });
  });

  describe("Recall message field", () => {
    it("DEFAULT", async () => {
      const input = getByTestId("update-hunt-recall-message");
      expect(input).toBeInTheDocument();
      expect(input).toHaveValue("Come on back now");
    });

    it("VALID", async () => {
      const input = getByTestId("update-hunt-recall-message");
      expect(input).toBeInTheDocument();

      const originalValue = input.getAttribute("value");
      await act(async () => {
        fireEvent.input(input, { target: { value: recallMsg } });
      });
      expect(input).not.toHaveValue(originalValue);
      expect(input).toHaveValue(recallMsg);
    });

    it("INVALID - empty", async () => {
      const input = getByTestId("update-hunt-recall-message");
      expect(input).toBeInTheDocument();

      await act(async () => {
        fireEvent.input(input, { target: { value: "" } });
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

    it("INVALID - value", async () => {
      const input = getByTestId("update-hunt-recall-message");
      expect(input).toBeInTheDocument();

      await act(async () => {
        fireEvent.input(input, { target: { value: 123 } });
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
      const nameInput = getByTestId("update-hunt-name");
      await act(async () => {
        fireEvent.input(nameInput, {
          target: { value: huntName },
        });
        nameInput.focus();
      });

      const recallInput = getByTestId("update-hunt-recall-message");
      await act(async () => {
        fireEvent.input(recallInput, {
          target: { value: recallMsg },
        });
        recallInput.focus();
      });

      await chooseAnotherDay("update-hunt-start");
      await chooseAnotherDay("update-hunt-end");
    });

    it("submit is fired", async () => {
      // TEST FORM ACTIONS
      const confirmBtn = getByRole("button", { name: "Update Hunt" });
      expect(confirmBtn).not.toBeDisabled();

      await act(async () => {
        fireEvent.submit(confirmBtn);
      });
      await waitFor(() => {
        expect(mockedCreate).toHaveBeenCalled();
        expect(handleCloseMock).toBeCalledTimes(1);
      });
    });
  });
});
