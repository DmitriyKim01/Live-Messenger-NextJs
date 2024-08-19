"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthFormType, LOGIN, REGISTER } from "@/components/custom/tabs";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import axios from "axios";
import { toast, useToast } from "@/components/ui/use-toast"

import {
  loginFormSchema,
  registerFormSchema,
} from "@/lib/forms_schema/schemas";

import { FormFieldComponent } from "@/components/custom/form_field";
import { useQuery, useQueryClient, useMutation } from "react-query";

interface AuthFormProps {
  type: AuthFormType;
  buttonText: string;
}

export const AuthForm: React.FC<AuthFormProps> = ({ type, buttonText }) => {
  const schema = type === LOGIN ? loginFormSchema : registerFormSchema;
  const { toast } = useToast()
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      emailAddress: "",
      password: "",
      ...(type === REGISTER && { confirmPassword: "" }),
    },
  });

  const { mutate: loginUser, isLoading: isLoginLoading } = useMutation(
    (data: z.infer<typeof schema>) => {
      const response = axios.post("/api/login", data);
      return response;
    },
    {
      onSuccess: (data) => {

      },
      onError: (error) => {

      },
    }
  );

  const {
    mutate: registerUser,
    isLoading: isRegisterLoading
  } = useMutation(
    (data: z.infer<typeof schema>) => {
      const response = axios.post("/api/register", data);
      console.log(response);
      return response;
    },
    {
      onSuccess: (data) => {
        toast({
          title: "User registered!",
          description: "You can now login",
        })
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "User registered!",
          description: "You can now login",
        })
      },
    }
  );

  const isLoading = isLoginLoading || isRegisterLoading;

  const handleFormSubmit = (data: z.infer<typeof schema>) => {
    if (type === LOGIN) {
      loginUser(data);
    } else {
      registerUser(data);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)}>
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
        <Button disabled={isLoading} className="w-full mt-6" type="submit">
          {!isLoading && `${type}`}
          {isLoading && (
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
