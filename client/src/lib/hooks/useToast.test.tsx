import { act, renderHook } from "@testing-library/react";
import { notifications } from "@mantine/notifications";
import { useToast, type ToastVariant } from "./useToast";

vi.mock("@mantine/notifications", () => ({
  notifications: {
    show: vi.fn(),
  },
}));

const show = vi.mocked(notifications.show);

const VARIANT_COLORS: Record<ToastVariant, string> = {
  default: "gray",
  success: "green",
  error: "red",
  warning: "yellow",
  info: "blue",
};

describe("useToast", () => {
  beforeEach(() => {
    show.mockClear();
  });

  it.each(Object.keys(VARIANT_COLORS) as ToastVariant[])(
    "maps %s to a Mantine notification",
    (variant) => {
      const { result } = renderHook(() => useToast());
      const [toast] = result.current;

      act(() => {
        toast({ variant, message: "Saved" });
      });

      expect(show).toHaveBeenCalledWith({
        id: expect.any(String),
        message: "Saved",
        color: VARIANT_COLORS[variant],
        autoClose: variant === "error" ? 8_000 : 3_000,
      });
    }
  );

  it("uses the default message and timeout when no variant is passed", () => {
    const { result } = renderHook(() => useToast());
    const [toast] = result.current;

    act(() => {
      toast();
    });

    expect(show).toHaveBeenCalledWith({
      id: expect.any(String),
      message: "Uh oh! An error ocurred. Please try again later.",
      color: "gray",
      autoClose: 3_000,
    });
  });
});
