"use client";

import { FullMessageType } from "@/lib/types";
import clsx from "clsx";
import { useSession } from "next-auth/react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarStatus,
} from "@/components/ui/avatar";
import { format } from "date-fns";
import { Image } from "@radix-ui/react-avatar";

interface MessageBoxProps {
  message: FullMessageType;
  isLast?: boolean;
}

const MessageBox: React.FC<MessageBoxProps> = ({ message, isLast }) => {
  const session = useSession();

  const isOwn = session?.data?.user?.email === message.sender.email;
  const seenList = (message.seen || [])
    .filter((user) => user.email !== message.sender.email)
    .map((user) => user.name)
    .join(", ");

  const containerClass = clsx(
    "flex gap-3 p-4 w-full",
    isOwn ? "justify-end" : "justify-start"
  );

  const avatarClass = clsx("", isOwn && "order-2");

  const bodyClass = clsx("flex flex-col gap-2", isOwn && "items-end");

  const messageClass = clsx(
    "text-sm w-fit overflow-hidden  ",
    isOwn ? "bg-primary text-white" : "bg-secondary text-secondary-foreground",
    message.image ? "rounded-md p-0" : "rounded-lg py-2 px-3"
  );

  return (
    <div className={containerClass}>
      <Avatar className={avatarClass}>
        <AvatarImage
          src={message.sender.image as string}
          alt="AV"
          className="rounded-full"
        />
        <AvatarFallback>AV</AvatarFallback>
        <AvatarStatus  />
      </Avatar>
      <div className={bodyClass}>
      <div className="text-xs text-muted-foreground">
            {format(new Date(message.createdAt), "p")}
          </div>
        <div className={messageClass}>
          {message.image ? (
            <Image
              alt="Image"
              height="288"
              width="288"
              src={message.image}
              className="object-cover cursor-pointer hover:scale-110 transition translate"
            />
          ) : (
            message.body
          )}
        </div>
        <div className="flex items-center gap-1">
          <div className="text-sm text-muted-foreground">
            {/* {message.sender.name} */}
          </div>

          {seenList.length !== 0 && isLast && isOwn &&  (
            <div className="text-xs text-muted-foreground">
             
              Seen by {seenList}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBox;
