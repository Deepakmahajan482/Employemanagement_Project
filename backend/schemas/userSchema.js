import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(3),
  gmail: z.string().email(),
  password: z
    .string()
    .min(6)
    .max(20)
    .regex(/[a-z]/)
    .regex(/[A-Z]/)
    .regex(/[0-9]/)
    .regex(/[!@#$%^&*()]/),
  role: z.string().default("Employee"),
  contact:z.string().length(10,"please enter the correct  mobile number")
});