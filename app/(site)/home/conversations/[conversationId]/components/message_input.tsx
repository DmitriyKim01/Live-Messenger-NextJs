"use client";

import {
  Control,
  FieldValues,
  ControllerRenderProps,
  UseFormRegister,
  FieldErrors,
} from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

interface FormFieldProps {
  id: string;
  placeholder?: string;
  required?: boolean;
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors;
  type?: string;
}

import React from "react";

const MessageInput: React.FC<FormFieldProps> = ({
  id,
  placeholder,
  required,
  register,
  errors,
  type,
}) => {
  return (
    <div className="relative w-full h-full flex items-center ">
      <input
        type={type}
        id={id}
        autoComplete={id}
        {...register(id, { required })}
        placeholder={placeholder}
        className="
        text-black
        font-light
        h-[40px]
        py-2
        px-4
        bg-background
        text-foreground
        w-full
        rounded-lg
        focus:outline-none
        text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none   disabled:cursor-not-allowed disabled:opacity-50
        border
        "
      />
    </div>
  );
};

export default MessageInput;
