"use client";

import useConversation from "@/app/(site)/hooks/useConversation";
import { sendMessageFormSchema } from "@/lib/types/schemas";
import * as z from "zod";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useMutation } from "react-query";
import { on } from "events";
import { IoIosImages } from "react-icons/io";
import { Form } from "@/components/ui/form";
import MessageInput from "./message_input";
import { Button } from "@/components/ui/button";
import { HiPaperAirplane } from "react-icons/hi";
import { toast } from "@/components/ui/use-toast";

const FormComponent = () => {
  const { conversationId } = useConversation();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FieldValues>({
    defaultValues: {
      message: "",
    },
  });

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    setValue("message", "", { shouldValidate: true });
    axios.post(`/api/messages`, { ...data, conversationId });
  };

  return (
    <section
      className="
    p-2

    flex
    items-center
    gap-2
    lg:gap-4
    w-full
    rounded-lg
   
  "
    >
      <div
        onClick={() =>
          toast({
            variant: "destructive",
            title: "Feature not available",
            duration: 4000,
            description:
              "This feature is not available yet. Please check back later.",
          })
        }
      >
        <IoIosImages
          size={40}
          className="cursor-pointer hover:bg-accent rounded-lg text-primary"
        />
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex items-center gap-2  w-full h-[50px]"
      >
        <MessageInput
          id="message"
          register={register}
          errors={errors}
          required
          placeholder="Type a message:"
        />
        <Button
          type="submit"
          className="
      rounded-lg
      p-2
      cursor-pointer
      transition
    "
        >
          <HiPaperAirplane size={24} className="h-full w-auto" />
        </Button>
      </form>
    </section>
  );
};

export default FormComponent;
