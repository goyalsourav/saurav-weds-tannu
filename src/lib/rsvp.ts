import { z } from "zod";

export const MAX_GUESTS = 20;

export const rsvpSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your name").max(100),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\-\s()]{7,20}$/, "Please enter a valid phone number"),
    attending: z.boolean(),
    guestCount: z.number().int().min(0).max(MAX_GUESTS),
    events: z.array(z.string().max(40)).max(10),
    message: z.string().trim().max(500),
    trap: z.string().max(200),
  })
  .refine((v) => !v.attending || v.guestCount >= 1, {
    message: "Please tell us how many guests are coming",
    path: ["guestCount"],
  });

export type RsvpInput = z.infer<typeof rsvpSchema>;
