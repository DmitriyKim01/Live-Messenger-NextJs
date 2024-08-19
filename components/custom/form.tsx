"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthFormType, LOGIN, REGISTER } from "@/components/custom/tabs";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useState } from "react";
import { Loader2 } from "lucide-react";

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
  const [loading, setLoading] = useState(false);
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      emailAddress: "",
      password: "",
      ...(type === REGISTER && { confirmPassword: "" }),
    },
  });

  const loginUser = () => {
    setLoading(true);
    console.log("login user");
  };
  const registerUser = () => {
    setLoading(true);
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
        <Button
          disabled={loading}
          className="w-full mt-6"
          type="submit"
          onClick={form.handleSubmit(onSubmit)}
        >
          {!loading && `${type}`}
          {loading && (
            <div className="flex justify-center">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please wait
            </div>
          )}
        </Button>
      </form>
    </Form>
  );
};

export default AuthForm;
