"use client";
import { Conversation, Message, User } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useCallback, useMemo } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useState } from "react";
import clsx from "clsx";

import { format } from "date-fns";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarStatus,
} from "@/components/ui/avatar";
import { FullConversationType } from "@/lib/types";
import useOtherUser from "@/app/(site)/hooks/useOtherUser";
import { Card } from "@/components/ui/card";

interface ConversationBoxProps {
  conversation: FullConversationType;
  selected?: boolean;
}

const ConversationBox: React.FC<ConversationBoxProps> = ({
  conversation,
  selected,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const otherUser = useOtherUser(conversation);
  const session = useSession();
  const router = useRouter();

  const handleClick = useCallback(() => {
    setIsLoading(true);
    router.push(`/home/conversations/${conversation.id}`);
  }, [conversation.id, router]);

  const lastMessage = useMemo(() => {
    const messages = conversation.messages || [];
    return messages[messages.length - 1];
  }, [conversation.messages]);

  const userEmail = useMemo(() => {
    return session.data?.user?.email;
  }, [session.data?.user?.email]);

  const hasSeen = useMemo(() => {
    if (!lastMessage) {
      return false;
    }
    const seenArray = lastMessage.seen || [];

    if (!userEmail) {
      return false;
    }

    return seenArray.filter((user) => user.email === userEmail).length !== 0;
  }, [userEmail, lastMessage]);

  const lastMessageText = useMemo(() => {
    if (lastMessage?.image) {
      return "Sent an image";
    }
    if (lastMessage?.body) {
      return lastMessage.body;
    }

    return "Started a conversation";
  }, [lastMessage]);

  return (
    <div className="flex h-full">
      {selected && <Card className="w-[7px]  flex-5 bg-primary mr-1"></Card>}
      <div
        onClick={handleClick}
        className={clsx(
          ` flex-1
          relative
          flex
          items-center
          space-x-3
          border
          p-3
          hover:bg-accent
          rounded-lg
          transition
          cursor-pointer
          text-ellipsis 
          overflow-hidden
          truncate
        `,
          selected ? "bg-accent" : ""
        )}
      >
        <Avatar className=" h-9 w-9 flex-shrink-0 rounded-full bg-primary">
          <AvatarImage
            src={otherUser.image as string}
            alt="AV"
            className="rounded-full"
          />
          <AvatarFallback>AV</AvatarFallback>
          <AvatarStatus />
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="focus:outline-none flex flex-col justify-center truncate">
            <div className="flex justify-between items-center mb-1">
              <p className="text-sm font-medium leading-none">
                {conversation.name || otherUser.name}
              </p>
              {lastMessage?.createdAt && (
                <p className="text-sm text-muted-foreground">
                  {format(new Date(lastMessage.createdAt), "p")}
                </p>
              )}
            </div>
            <p
              className={clsx(
                "text-xs ",
                hasSeen ? "text-muted-foreground" : "text-secondary-foreground"
              )}
            >
              {lastMessageText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConversationBox;
