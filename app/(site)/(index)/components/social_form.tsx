"use client";

import SocialButton from "@/app/(site)/(index)/components/social_button";
import { BsGithub } from "react-icons/bs";
import { FaGoogle } from "react-icons/fa";
import { signIn } from "next-auth/react";
import { useMutation } from "react-query";
import { toast } from "@/components/ui/use-toast";

export const SocialForm = () => {
  const { mutate: connectWithSocial, isLoading } = useMutation(
    async (service: string) => await signIn(service, { redirect: false }),
    {
      onSuccess: (data) => {
        console.log(data);
        toast({
          title: "Successfull redirect!",
          duration: 3000,
          description: `You can now login with a third party provider`,
        });
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Login failed!",
          duration: 3000,
          description: "Something went wrong, please try again",
        });
      },
    }
  );
  return (
    <section className=" w-full flex justify-between">
      <SocialButton
        icon={BsGithub}
        onClickEvent={() => connectWithSocial("github")}
        title="Github"
        style="flex-1 mr-2"
        disabled={isLoading}
      />
      <SocialButton
        icon={FaGoogle}
        onClickEvent={() => connectWithSocial("google")}
        title="Google"
        style="flex-1 ml-2"
        disabled={isLoading}
      />
    </section>
  );
};

export default SocialForm;
