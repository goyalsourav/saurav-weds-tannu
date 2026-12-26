import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { reachedScratchThreshold, ScratchDate } from "./ScratchDate";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("Scratch date", () => {
  it("reveals at ten percent, but not below ten percent", () => {
    const pixels = new Uint8ClampedArray(100 * 4).fill(255);
    for (let i = 0; i < 9; i++) pixels[i * 4 + 3] = 0;
    expect(reachedScratchThreshold(pixels)).toBe(false);
    pixels[9 * 4 + 3] = 0;
    expect(reachedScratchThreshold(pixels)).toBe(true);
  });

  it("keeps the countdown hidden until the accessible reveal action", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    render(<ScratchDate />);
    expect(screen.queryByRole("timer")).not.toBeInTheDocument();
    expect(screen.getByText("15 – 19 January 2027").closest("[aria-hidden]")).toHaveAttribute("aria-hidden", "true");
    fireEvent.click(screen.getByRole("button", { name: "Scratch to reveal the wedding date" }), { detail: 0 });
    expect(screen.getByRole("timer")).toBeVisible();
    expect(screen.getByTestId("scratch-date")).toHaveAttribute("data-revealed", "true");
  });
});