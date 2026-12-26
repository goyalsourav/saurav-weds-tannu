import { createServerFn } from "@tanstack/react-start";
import { rsvpSchema } from "./rsvp";

export const submitRsvp = createServerFn({ method: "POST" })
  .inputValidator((d) => rsvpSchema.parse(d))
  .handler(async ({ data }) => {
    const { saveRsvp } = await import("./rsvp.server");
    return saveRsvp(data);
  });
