import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { HiChat } from "react-icons/hi";
import { HiArrowLeftOnRectangle, HiUsers } from "react-icons/hi2";
import { signOut } from "next-auth/react";
import { useConversation } from "./useConversation";
import { IoSettingsOutline } from "react-icons/io5";

export const useRoutes = () => {
  const pathname = usePathname();
  const { conversationId } = useConversation();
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
        href: "home/settings",
        icon: IoSettingsOutline,
        active: pathname === "/home/settings",
      },
      {
        label: "Sign Out",
        href: "#",
        onClick: () => signOut(),
        icon: HiArrowLeftOnRectangle,
      },
    ],
    [pathname, conversationId]
  );

  return routes;
};

export default useRoutes;
