  import { z } from "zod";

  export const schema = z.object({
    full_name: z.string().trim().min(1, "Full Name is required"),
    email: z.string().trim().email("Invalid email format"),
    country: z.string().trim().min(1, "Country is required"),
    resume: z
      .any()
      .refine((file) => file && file.length > 0, "Resume is required")
      .refine(
        (file) => file && file[0]?.type === "application/pdf",
        "Only PDF files are allowed"
      ),
  });
