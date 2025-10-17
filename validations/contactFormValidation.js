import { z } from "zod";

export const schema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().email("Invalid email format"),
  mobile: z
    .string()
    .trim()
    .transform((val) => (val === "" ? undefined : val))
    .optional()
    .refine((val) => !val || /^\+?[1-9]\d{1,14}$/.test(val), {
      message: "Invalid mobile number",
    }),
  company: z.string().trim().optional(),
  emirate: z.string().trim().optional(),
  area_of_interest: z.string().min(1, "Please select an area of interest"),
  inquiry_remarks: z.string().trim().optional(),
});
