"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthFormType, LOGIN, REGISTER } from "@/components/custom/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";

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
  description: string;
}

export const AuthForm: React.FC<AuthFormProps> = ({ type, description }) => {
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
    <Card>
      <CardHeader>
        <CardTitle>{type}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-2">
        <Form {...form}>
          <form >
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
        </Form>
      </CardContent>

      <CardFooter>
        <Button className="w-full" type="submit" onClick={form.handleSubmit(onSubmit)}>
          Save changes
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AuthForm;

{
  /* <Form {...form}>
<form
  onSubmit={form.handleSubmit(onSubmit)}
  className="max-w-md w-full flex flex-col gap-4"
>
  <FormField
    control={form.control}
    name="emailAddress"
    render={({ field }) => {
      return (
        <FormItem>
          <FormLabel>Email Address</FormLabel>
          <FormControl>
            <Input placeholder="Email address" type="email" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      );
    }}
  />
 
  <FormField
    control={form.control}
    name="password"
    render={({ field }) => {
      return (
        <FormItem>
          <FormLabel>New Password</FormLabel>
          <FormControl>
            <Input placeholder="Password" type="password" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      );
    }}
  />
  
  <Button type="submit" className="w-full">
    Submit
  </Button>
</form>
</Form> */
}
