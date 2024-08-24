"use client";
import useOtherUser from "@/app/(site)/hooks/useOtherUser";
import { Conversation, User } from "@prisma/client";
import Link from "next/link";
import { useMemo } from "react";
import { HiChevronLeft } from "react-icons/hi";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarStatus,
} from "@/components/ui/avatar";
import { HiEllipsisHorizontal } from "react-icons/hi2";

interface HeaderProps {
  conversation: Conversation & {
    users: User[];
  };
}

const Header: React.FC<HeaderProps> = ({ conversation }) => {
  const otherUser = useOtherUser(conversation);
  const statusText = useMemo(() => {
    if (conversation.isGroup) {
      return `${conversation.users.length} participants`;
    }
    return "Active";
  }, [conversation]);
  return (
    <section
      className="
      w-full
      flex
      bg-secondary
      sm:px-4
      py-3
      px-4
      lg:px-4
      justify-between
      items-center
      shadow-sm
      rounded-lg
      border
    "
    >
      <div className="flex gap-3 items-center">
        <Link
          href="/home/conversations"
          className="
          lg:hidden
          block
          text-secondary-foreground
          hover:text-secondary-foreground
          transition
          cursor-pointer
          padding-2
        "
        >
          <HiChevronLeft size={32} />
        </Link>

        <Avatar className=" h-9 w-9 flex-shrink-0 rounded-full bg-primary mr-2">
          <AvatarImage
            src={otherUser.image as string}
            alt="AV"
            className="rounded-full"
          />
          <AvatarFallback>AV</AvatarFallback>
          <AvatarStatus />
        </Avatar>
        <div className="flex flex-col">
          <div>{conversation.name || otherUser.name}</div>
          <div
            className="
                        text-sm
                        font-light
                        text-muted-foreground
                      "
                        >
            {statusText}
          </div>
        </div>
      </div>

      <HiEllipsisHorizontal 
      size={24}
      onClick={() => {}}
      className="
        text-secondary-foreground
        cursor-pointer
        hover:text-accent-foreground
        transition
      "
      />
    </section>
  );
};

export default Header;
