"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthFormType, LOGIN, REGISTER } from "@/components/custom/tabs";
import { Button } from "@/components/ui/button";
import { SeparatorComponent } from "@/components/custom/separator";
import { SocialForm } from "@/components/custom/social_form";
import { Form } from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { FormFieldComponent } from "@/components/custom/form_field";

const loginFormSchema = z.object({
  emailAddress: z.string().email(),
  password: z.string().min(8).max(100),
});

const registerFormSchema = z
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

interface AuthFormProps {
  type: AuthFormType;
  buttonText: string;
}

export const AuthForm: React.FC<AuthFormProps> = ({ type, buttonText }) => {
  const schema = type === LOGIN ? loginFormSchema : registerFormSchema;

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      emailAddress: "",
      password: "",
      ...(type === REGISTER && { confirmPassword: "" }),
    },
  });

  const loginUser = () => {
    console.log("login user");
  };
  const registerUser = () => {
    console.log("register user");
  };
  const onSubmit = type === LOGIN ? loginUser : registerUser;

  return (
    <Form {...form}>
      <form>
        <FormFieldComponent
          control={form.control}
          name="emailAddress"
          label="Email"
          placeholder="Email address"
          type="email"
        />
        <FormFieldComponent
          control={form.control}
          name="password"
          label="Password"
          placeholder=""
          type="password"
        />
        {type === REGISTER && (
          <FormFieldComponent
            control={form.control}
            name="confirmPassword"
            label="Confirm Password"
            placeholder=""
            type="password"
          />
        )}
      </form>
      <Button
        className="w-full"
        type="submit"
        onClick={form.handleSubmit(onSubmit)}
      >
        {type}
      </Button>
    </Form>
  );
};

export default AuthForm;
