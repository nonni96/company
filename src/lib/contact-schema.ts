import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(1),
  company: z.string().min(1),
  email: z.string().email(),
  phone: z.string(),
  service: z.enum(["new_site", "redesign", "cms", "other"]),
  budget: z.enum(["under_200", "200_400", "over_400", "unsure"]),
  message: z.string(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
