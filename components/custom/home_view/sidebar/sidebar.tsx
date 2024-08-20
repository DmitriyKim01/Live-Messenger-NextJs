"use client";
import React, { useEffect, useState } from "react";
import { Sidebar, SidebarBody, SidebarLink, SidebarLinkAvatar} from "@/components/ui/sidebar";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useRoutes } from "@/app/hooks/useRoutes";
import { useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import { set } from "zod";
import { Logo, LogoIcon } from "@/components/custom/home_view/sidebar/logo";

export const SidebarComponent = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const routes = useRoutes();
  const { data: session } = useSession();

  const [open, setOpen] = useState(false);
  const {setTheme} = useTheme();
  
  useEffect(() => {
    setTheme("dark");
  }, []);

  return (
    <main
      className={cn(
        " flex flex-col md:flex-row bg-gray-100 dark:bg-neutral-800 w-full flex-1  mx-auto border border-neutral-200 dark:border-neutral-700 overflow-hidden",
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


export default SidebarComponent;
