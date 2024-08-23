"use client";
import useOtherUser from "@/app/(site)/hooks/useOtherUser";
import { Conversation, User } from "@prisma/client";
import { useMemo } from "react";

interface HeaderProps {
  conversation: Conversation & {
    users: User[]
  }
}

const Header: React.FC<HeaderProps> = ({conversation}) => {
  const otherUser = useOtherUser(conversation);
  const statusText = useMemo(() => {
    if (conversation.isGroup) {
      return `${conversation.users.length} participants`
    }
    return 'Active';
  }, [conversation]);
  return (
    <section className="
      w-full
      bg-red-500
      flex
      sm:px-4
      py-3
      px-4
      lg:px-6
      justify-between
      items-center
      shadow-sm
    ">
      
    </section>
  )
}

export default Header