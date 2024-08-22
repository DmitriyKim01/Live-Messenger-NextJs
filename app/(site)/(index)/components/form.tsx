"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthFormType, LOGIN, REGISTER } from "@/app/(site)/(index)/components/tabs";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "@/components/ui/use-toast";

import {
  loginFormSchema,
  registerFormSchema,
} from "@/lib/forms_schema/schemas";

import { FormFieldComponent } from "@/app/(site)/(index)/components/form_field";
import { useQuery, useQueryClient, useMutation } from "react-query";
import { signIn, SignInResponse, useSession } from "next-auth/react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface AuthFormProps {
  type: AuthFormType;
}

export const AuthForm: React.FC<AuthFormProps> = ({ type }) => {
  const schema = type === LOGIN ? loginFormSchema : registerFormSchema;
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      emailAddress: "",
      password: "",
      ...(type === REGISTER && { confirmPassword: "" }),
    },
  });

  const session = useSession();
  const router = useRouter();
  useEffect(() => {
    if (session?.status === "authenticated"){
      router.push("/home/users");
    }
  }, [session?.status, router]);

  const { mutate: loginUser, isLoading: isLoginLoading } = useMutation(
    async (data: z.infer<typeof schema>) => {
      const response = await signIn("credentials", {
        redirect: false,
        email: data.emailAddress,
        password: data.password,
      });
      if (!response || !response.ok) {
        throw new Error("Invalid credentials");
      }
      return response;
    },
    {
      onSuccess: (data) => {
        toast({
          title: "Login successful!",
          duration: 3000,
          description: "You are now logged in",
        });
        router.push("/home/users");
      },
      onError: (error: Error) => {
        console.log(error);
        toast({
          variant: "destructive",
          title: "Oops something went wrong!",
          duration: 3000,
          description: error.message,
        });
      },
    }
  );

  const { mutate: registerUser, isLoading: isRegisterLoading } = useMutation(
    async (data: z.infer<typeof schema>) => {
      const response = await axios.post("/api/register", data);
      return response.data; // Ensure you return the response data
    },
    {
      onSuccess: async (data: any, credentials: z.infer<typeof schema>) => {
        const result = await signIn("credentials", {
          email: data.email,
          password: credentials.password
        });

        if (result?.error) {
          toast({
            variant: "destructive",
            title: "Oops something went wrong!",
            duration: 3000,
            description: result.error,
          });
        } else {
          toast({
            title: "User registered!",
            duration: 3000,
            description: "You are now logged in",
          });
          router.push("/users");
        }
      },
      onError: (error) => {
        console.log(error);
        toast({
          variant: "destructive",
          title: "Oops something went wrong!",
          duration: 3000,
          description: "An error occurred while registering user",
        });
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
