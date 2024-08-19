"use client";

import SocialButton from "@/components/custom/social_button";
import { BsGithub } from "react-icons/bs";
import { FaGoogle } from "react-icons/fa";
import { useState } from "react";

export const SocialForm = () => {


  const connectWithGithub = () => {
    console.log("connect with github");
  };
  const connectWithGoogle = () => {
    console.log("connect with google");
  };

  return (
      <section className=" w-full flex justify-between">
        <SocialButton
          icon={BsGithub}
          onClick={connectWithGithub}
          title="Github"
          style="flex-1 mr-2"
        />
        <SocialButton
          icon={FaGoogle}
          onClick={connectWithGoogle}
          title="Google"
          style="flex-1 ml-2"
        />
      </section>
  );
};

export default SocialForm;
