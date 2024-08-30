import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { HiChat } from "react-icons/hi";
import { HiArrowLeftOnRectangle, HiUsers } from "react-icons/hi2";
import { signOut } from "next-auth/react";
import { useConversation } from "./useConversation";
import { IoSettingsOutline } from "react-icons/io5";
import { toast } from "@/components/ui/use-toast";
import { IoSunnyOutline } from "react-icons/io5";
import { FaRegMoon } from "react-icons/fa";
import { useTheme } from "next-themes";

export const useRoutes = () => {
  const pathname = usePathname();
  const { conversationId } = useConversation();
  const { theme, setTheme } = useTheme();

  const routes = useMemo(
    () => [
      {
        label: "Chat",
        href: "/home/conversations",
        icon: HiChat,
        active: pathname === "/home/conversations" || !!conversationId,
      },
      {
        label: "Users",
        href: "/home/users",
        icon: HiUsers,
        active: pathname === "/home/users",
      },
      {
        label: "Settings",
        href: "#",
        icon: IoSettingsOutline,
        active: pathname === "/home/settings",
        onClick: () =>
          toast({
            title: "The settings page is not available yet",
            description: "Please check back later",
            variant: "destructive",
          }),
      },
      {
        label: "Theme: Light",
        href: "#",
        icon: IoSunnyOutline,
        active: false,
        onClick: () => {
            setTheme("light");
            toast({
              title: "Theme changed to dark",
              description: "Enjoy the dark theme",
            });
        },
      },
      {
        label: "Theme: Dark",
        href: "#",
        icon: FaRegMoon,
        active: false,
        onClick: () => {
            setTheme("dark");
            toast({
              title: "Theme changed to light",
              description: "Enjoy the light theme",
            });
        },
      },
   
      {
        label: "Sign Out",
        href: "#",
        onClick: () => signOut(),
        icon: HiArrowLeftOnRectangle,
      },
    ],
    [pathname, conversationId, setTheme]
  );

  return routes;
};

export default useRoutes;
