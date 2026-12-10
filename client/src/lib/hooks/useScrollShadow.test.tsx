import { forwardRef } from "react";
import { render, renderHook, screen, waitFor } from "@testing-library/react";
import { useScrollShadow } from "./useScrollShadow";

const DummyComponent = forwardRef<HTMLDivElement>((_, ref) => (
  <div
    ref={ref}
    data-testid="dummy-div"
    style={{
      height: "50px",
      display: "flex",
      flexDirection: "column",
      overflowY: "auto",
    }}
  >
    <div style={{ height: 25 }}>BLAH</div>
  </div>
));

describe("useScrollShadow", () => {
  const disconnectSpy = vi.fn();
  const pendingTimers = new Set<ReturnType<typeof setTimeout>>();

  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class MockedResizeObserver {
        constructor(cb: ResizeObserverCallback) {
          const timer = setTimeout(() => {
            pendingTimers.delete(timer);
            cb([], this);
          }, 100);
          pendingTimers.add(timer);
        }

        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = disconnectSpy;
      }
    );
  });

  afterEach(() => {
    for (const timer of pendingTimers) clearTimeout(timer);
    pendingTimers.clear();
    disconnectSpy.mockClear();
    vi.unstubAllGlobals();
  });

  it("hook default state", async () => {
    const { result } = renderHook(() => useScrollShadow<HTMLDivElement>());
    const { hasOverflow, ref } = result.current;

    expect(hasOverflow).toBe(false);
    expect(ref).toEqual({ current: null });
  });

  it("REF applied to an element", async () => {
    const { result } = renderHook(() => useScrollShadow<HTMLDivElement>());
    const { ref } = result.current;

    await waitFor(() => render(<DummyComponent ref={ref} />));
    const scrollableDiv = screen.getByTestId("dummy-div");

    expect(scrollableDiv).toBeInTheDocument();
    expect(ref.current).not.toEqual(null);
    expect(ref.current).toHaveAttribute("data-testid", "dummy-div");
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it("ResizeObserver disconnects", async () => {
    const { result, unmount: unmountHook } = renderHook(() =>
      useScrollShadow<HTMLDivElement>()
    );
    const { ref } = result.current;

    const { unmount: unmountComponent } = await waitFor(() =>
      render(<DummyComponent ref={ref} />)
    );

    unmountComponent();
    unmountHook();

    expect(disconnectSpy).toBeCalled();
  });
});
