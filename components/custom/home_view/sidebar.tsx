"use client";
import React, { useState } from "react";
import { Sidebar, SidebarBody, SidebarLink, SidebarLinkAvatar} from "@/components/ui/sidebar";
import { HiArrowLeftOnRectangle, HiUsers } from "react-icons/hi2";
import {
  IconArrowLeft,
  IconBrandTabler,
  IconSettings,
  IconUserBolt,
} from "@tabler/icons-react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useRoutes } from "@/app/hooks/useRoutes";
import { useSession } from "next-auth/react";

export const SidebarComponent = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const routes = useRoutes();
  const { data: session } = useSession();

  const [open, setOpen] = useState(false);
  return (
    <main
      className={cn(
        "rounded-md flex flex-col md:flex-row bg-gray-100 dark:bg-neutral-800 w-full flex-1  mx-auto border border-neutral-200 dark:border-neutral-700 overflow-hidden",
        "h-full" // for your use case, use `h-screen` instead of `h-[60vh]`
      )}
    >
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
            {open ? <Logo /> : <LogoIcon />}
            <div className="mt-8 flex flex-col gap-2">
              <ul>
                {routes.map((item) => (
                  <li
                    key={item.label}
                    onClick={() => (item.onClick ? item.onClick() : () => {})}
                    className="my-2"
                  >
                    <SidebarLink
                      href={item.href}
                      label={item.label}
                      icon={item.icon}
                      onClick={item.onClick}
                      active={item.active}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <SidebarLinkAvatar
              avatar={session?.user?.image as string}
              href="#"
              label="Dmitriy Kim"
              className="h-7 w-7 flex-shrink-0 rounded-full"
            />
          </div>
        </SidebarBody>
      </Sidebar>
      {children}
    </main>
  );
};
export const Logo = () => {
  return (
    <Link
      href="#"
      className="font-normal justify-center flex space-x-2 items-center text-sm text-black py-1 relative z-20"
    >
      <div className="h-5 w-6 bg-black dark:bg-white rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm flex-shrink-0" />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-medium text-black dark:text-white whitespace-pre"
      >
        Messenger
      </motion.span>
    </Link>
  );
};
export const LogoIcon = () => {
  return (
    <Link
      href="#"
      className="font-normal  flex justify-center space-x-2 items-center text-sm text-black py-1 relative z-20"
    >
      <div className="h-5 w-6 bg-black dark:bg-white rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm flex-shrink-0" />
    </Link>
  );
};

export default SidebarComponent;
