import { z } from "zod";

export const SignupSchema = z
  .object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.email(),
    phone: z
      .string()
      .regex(/^(?:0\d{10}|\+?[1-9]\d{7,14})$/, "Enter a valid phone number")
      .transform((val) => {
        // If it's Nigerian local (starts with 0 and 11 digits), normalize to +234
        if (/^0\d{10}$/.test(val)) {
          return "+234" + val.slice(1);
        }
        // If already has +, keep it
        if (val.startsWith("+")) {
          return val;
        }
        // Otherwise, just prefix +
        return "+" + val;
      }),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
  });

export type SignupForm = z.infer<typeof SignupSchema>;
