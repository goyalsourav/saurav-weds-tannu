import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { Countdown } from "./Countdown";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

it("counts down to Baraat at 1 PM IST", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2027-01-19T12:00:00+05:30"));
  render(<Countdown />);
  expect(screen.getByRole("timer").textContent).toBe("00Days01Hours00Minutes00Seconds");
});