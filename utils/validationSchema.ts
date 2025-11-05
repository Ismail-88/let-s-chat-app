import { z } from "zod";

export const loginSchema = z
  .object({
    email: z.string().optional(),
    username: z.string().optional(),
    password: z.string().min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.email || data.username, {
    message: "Email or username is required",
    path: ["email"], // Attach error to email field for unified feedback
  });
