import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockHunt } from "@msw/utils/mockHunts";
import { renderWrapper } from "@test/renderWrapper";
import { FormTestWrapper } from "@test/FormTestWrapper";
import { ResultsFilters } from "./ResultsFilters";

const selectedPills = () => document.querySelectorAll(".mantine-Pill-root");

describe("ResultsFilters", () => {
  it("selects a team and a clue, then clears both", async () => {
    const user = userEvent.setup();
    const teamLabel = mockHunt.teams[0].members.join(", ");
    const clueLabel = mockHunt.clues[0].description;

    await renderWrapper(
      <FormTestWrapper formValues={{ clueFilter: [], teamFilter: [] }}>
        <ResultsFilters />
      </FormTestWrapper>
    );

    const teamInput = await screen.findByRole("textbox", {
      name: "Filter by team",
    });
    const clueInput = screen.getByRole("textbox", { name: "Filter by clue" });

    await user.click(teamInput);
    await user.click(await screen.findByRole("option", { name: teamLabel }));
    expect(selectedPills()).toHaveLength(1);

    await user.click(clueInput);
    await user.click(await screen.findByRole("option", { name: clueLabel }));
    expect(selectedPills()).toHaveLength(2);

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(selectedPills()).toHaveLength(0);
  });
});
