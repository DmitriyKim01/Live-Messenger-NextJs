import * as z from "zod";

export const loginFormSchema = z.object({
  emailAddress: z.string().email(),
  password: z.string().min(8).max(100),
});

export const registerFormSchema = z
  .object({
    emailAddress: z.string().email(),
    password: z.string().min(8).max(100),
    confirmPassword: z.string().min(8).max(100),
  })
  .refine(
    (data) => {
      return data.password === data.confirmPassword;
    },
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  );
