import { z } from "zod";

export const checkoutSchema = z.object({
  customer_name: z.string().min(1, "Full name is required"),
  phone: z.string().min(8, "Valid phone number required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  wilaya_code: z.string().min(1, "Please select a wilaya"),
  commune: z.string().min(1, "Commune/City is required"),
  address: z.string().min(1, "Delivery address is required"),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
