import { expect, it } from "vitest";
import { EVENTS } from "@/lib/wedding-events";
import { EVENTS as celebrationEvents } from "@/lib/wedding";

it("makes Paanigrahan available for RSVP immediately after Baraat", () => {
  const baraat = EVENTS.findIndex((event) => event.id === "baraat");
  expect(EVENTS[baraat + 1]).toEqual({ id: "paanigrahan", name: "Paanigrahan" });
  expect(celebrationEvents.map((event) => event.id)).toEqual(EVENTS.map((event) => event.id));
});