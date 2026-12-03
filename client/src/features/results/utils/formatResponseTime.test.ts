import { formatResponseTime } from "./formatResponseTime";

describe("formatResponseTime", () => {
  it("formats whole seconds into a short duration", () => {
    expect(formatResponseTime(45)).toBe("45s");
    expect(formatResponseTime(60)).toBe("1m");
    expect(formatResponseTime(90)).toBe("1m 30s");
    expect(formatResponseTime(135)).toBe("2m 15s");
    expect(formatResponseTime(3600)).toBe("1h");
    expect(formatResponseTime(3661)).toBe("1h 1m 1s");
  });

  it("uses a dash when there is no measurable time", () => {
    expect(formatResponseTime(0)).toBe("—");
    expect(formatResponseTime(-5)).toBe("—");
    expect(formatResponseTime(Number.NaN)).toBe("—");
  });
});
