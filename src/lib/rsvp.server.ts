import { notifyOwner } from "@lovable.dev/email-js";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { EVENTS } from "./wedding-events";
import type { RsvpInput } from "./rsvp";

export async function saveRsvp(data: RsvpInput): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const known = new Set<string>(EVENTS.map((e) => e.id));
  const events = data.attending ? data.events.filter((e) => known.has(e)) : [];
  const guestCount = data.attending ? data.guestCount : 0;

  const { error } = await supabaseAdmin.from("rsvps").insert({
    id,
    name: data.name,
    phone: data.phone,
    attending: data.attending,
    guest_count: guestCount,
    events,
    message: data.message,
  });
  if (error) {
    console.error("rsvp insert failed", error.message);
    return { ok: false };
  }
  if (data.trap) return { ok: true };

  const eventNames = EVENTS.filter((e) => (events as string[]).includes(e.id)).map((e) => e.name);
  const result = await notifyOwner(
    {
      subject: "New wedding RSVP",
      text: [
        `Name: ${data.name}`,
        `Phone: ${data.phone}`,
        `Attending: ${data.attending ? "Yes" : "No"}`,
        `Guests: ${guestCount}`,
        `Events: ${eventNames.join(", ") || "-"}`,
        "",
        data.message,
      ].join("\n"),
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `rsvp-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
