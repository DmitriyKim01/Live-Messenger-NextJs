"use client";
import React, { useEffect, useState } from "react";
import {
  Sidebar,
  SidebarBody,
  SidebarLink,
  SidebarLinkAvatar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { useRoutes } from "@/app/(site)/hooks/useRoutes";

import { useTheme } from "next-themes";
import { Logo, LogoIcon } from "@/components/custom/logo";
import { User } from "@prisma/client";

interface SidebarProps {
  children: React.ReactNode;
  currentUser: User;
}

export const SidebarComponent: React.FC<SidebarProps> = ({
  children,
  currentUser,
}) => {
  const routes = useRoutes();

  const [open, setOpen] = useState(false);
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme("dark");
  }, []);

  return (
    <nav
      className={cn(
        " flex flex-col md:flex-row bg-background w-full flex-1  mx-auto border border-neutral-200 dark:border-neutral-700 overflow-hidden",
        "h-screen" // for your use case, use `h-screen` instead of `h-[60vh]`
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
              avatar={currentUser.image as string}
              href="#"
              label={currentUser.name as string}
              className="h-7 w-7 flex-shrink-0 rounded-full"
            />
          </div>
        </SidebarBody>
      </Sidebar>
      {children}
    </nav>
  );
};

export default SidebarComponent;
