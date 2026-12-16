import { z } from "zod";

export const leadSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(80),
  lastName: z.string().trim().max(80).optional(),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(25),
  company: z.string().trim().max(120).optional(),
  interest: z.string().trim().max(60).optional(),
  message: z.string().trim().max(2000).optional(),
  consent: z.boolean().refine((v) => v === true, {
    message: "Please accept the Privacy Policy to continue.",
  }),
  honeypot: z.string().max(0).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
