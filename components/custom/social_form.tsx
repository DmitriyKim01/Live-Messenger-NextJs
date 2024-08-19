"use client";

import SocialButton from "@/components/custom/social_button";
import { BsGithub } from "react-icons/bs";
import { FaGoogle } from "react-icons/fa";
import { useState } from "react";

export const SocialForm = () => {
  const [isLoading, setIsLoading] = useState(false);

  const connectWithGithub = () => {
    setIsLoading(true);
    console.log("connect with github");
  };
  const connectWithGoogle = () => {
    setIsLoading(true);
    console.log("connect with google");
  };

  return (
    <section className=" w-full flex justify-between">
      <SocialButton
        icon={BsGithub}
        onClick={connectWithGithub}
        title="Github"
        style="flex-1 mr-2"
        disabled={isLoading}
      />
      <SocialButton
        icon={FaGoogle}
        onClick={connectWithGoogle}
        title="Google"
        style="flex-1 ml-2"
        disabled={isLoading}
      />
    </section>
  );
};

export default SocialForm;
