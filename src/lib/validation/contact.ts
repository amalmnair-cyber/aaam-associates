import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Enter your full name").max(100),
  email: z.email("Enter a valid email"),
  phone: z.string().max(30).optional().or(z.literal("")),
  interest: z.enum(["insurance", "investments", "government-rto", "travel", "documentation", "land-construction", "not-sure"]),
  message: z.string().min(10, "Tell us a bit more (10+ characters)").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;
