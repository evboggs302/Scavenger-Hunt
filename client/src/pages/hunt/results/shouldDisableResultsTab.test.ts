import { shouldDisableResultsTab } from "./shouldDisableResultsTab";

const ready = {
  huntLoaded: true,
  isActive: false,
  markedComplete: false,
  responseCount: 0,
  countLoading: false,
  countFailed: false,
};

describe("shouldDisableResultsTab", () => {
  it("disables a hunt that has not started and has no responses", () => {
    expect(shouldDisableResultsTab(ready)).toBe(true);
  });

  it("stays enabled while the hunt is active, complete, or already has responses", () => {
    expect(shouldDisableResultsTab({ ...ready, isActive: true })).toBe(false);
    expect(shouldDisableResultsTab({ ...ready, markedComplete: true })).toBe(
      false
    );
    expect(shouldDisableResultsTab({ ...ready, responseCount: 3 })).toBe(false);
  });

  it("does not disable while the hunt or response count is still unresolved", () => {
    expect(shouldDisableResultsTab({ ...ready, huntLoaded: false })).toBe(
      false
    );
    expect(shouldDisableResultsTab({ ...ready, countLoading: true })).toBe(
      false
    );
    expect(shouldDisableResultsTab({ ...ready, countFailed: true })).toBe(
      false
    );
  });
});
