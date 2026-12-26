import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EnvelopeEntrance } from "./EnvelopeEntrance";

vi.mock("@tanstack/react-router", () => ({ useHydrated: () => true }));
beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Envelope entrance", () => {
  it("starts the song only on opening and lets guests mute and unmute", async () => {
    render(<EnvelopeEntrance><h1>Wedding details</h1></EnvelopeEntrance>);
    const player = screen.getByTestId("wedding-music") as HTMLAudioElement;
    expect(player.play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Open wedding invitation" }));
    fireEvent.animationEnd(screen.getByTestId("envelope-entrance"));
    fireEvent.click(await screen.findByRole("button", { name: "Mute music" }));
    expect(player.muted).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Unmute music" }));
    await screen.findByRole("button", { name: "Mute music" });
    expect(player.muted).toBe(false);
    expect(player.play).toHaveBeenCalledTimes(2);
    expect(player.loop).toBe(true);
  });

  it("offers a manual retry if the browser blocks playback", async () => {
    vi.mocked(HTMLMediaElement.prototype.play).mockRejectedValueOnce(new Error("Playback blocked"));
    render(<EnvelopeEntrance><h1>Wedding details</h1></EnvelopeEntrance>);
    fireEvent.click(screen.getByRole("button", { name: "Open wedding invitation" }));
    fireEvent.animationEnd(screen.getByTestId("envelope-entrance"));
    const retry = await screen.findByRole("button", { name: "Unmute music" });
    fireEvent.click(retry);
    await screen.findByRole("button", { name: "Mute music" });
  });

  it("keeps the invitation hidden until the guest taps and the opening completes", async () => {
    render(<EnvelopeEntrance><h1>Wedding details</h1></EnvelopeEntrance>);
    expect(screen.getByText("Wedding details")).not.toBeVisible();
    const entrance = screen.getByTestId("envelope-entrance");
    expect(entrance).toHaveAttribute("data-stage", "closed");
    fireEvent.click(screen.getByRole("button", { name: "Open wedding invitation" }));
    expect(entrance).toHaveAttribute("data-stage", "opening");
    expect(screen.getByText("Wedding details")).not.toBeVisible();
    fireEvent.animationEnd(entrance);
    await screen.findByRole("button", { name: "Mute music" });
    expect(screen.getByText("Wedding details")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Open wedding invitation" })).not.toBeInTheDocument();
  });
});