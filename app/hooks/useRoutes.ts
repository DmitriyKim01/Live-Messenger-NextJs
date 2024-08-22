import { use, useMemo } from "react";
import { usePathname } from "next/navigation";
import { HiChat, HiSun, HiMoon } from "react-icons/hi";
import { HiArrowLeftOnRectangle, HiUsers } from "react-icons/hi2";
import { signOut } from "next-auth/react";
import { useConversation } from "./useConversation";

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
        label: "Sign Out",
        href: "#",
        onClick: () => signOut(),
        icon: HiArrowLeftOnRectangle,
      },
    ],
    [pathname, conversationId]
  );

  return routes;
}

export default useRoutes;
