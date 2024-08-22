"use client";
import { Conversation, Message, User } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useCallback, useMemo } from "react";
import axios from "axios";
import { useSession } from "next-auth/react";
import { useState } from "react";
import clsx from "clsx";

import {format } from "date-fns";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarStatus,
} from "@/components/ui/avatar";
import { FullConversationType } from "@/lib/types";
import useOtherUser from "@/app/(site)/hooks/useOtherUser";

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
    router.push(`/conversations/${conversation.id}`);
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

    if (!userEmail){
      return false;
    }

    return seenArray.filter(user => user.email === userEmail).length !== 0; ;
  }, [userEmail, lastMessage]);

  const lastMessageText = useMemo(() => {
    if (lastMessage?.image) {
      return 'Sent an image';
    }
    if (lastMessage?.body){
      return lastMessage.body;
    }

    return "Started a conversation";
  }, [lastMessage]);

  return (
    <div
      onClick={handleClick}
      className={clsx(` w-full
        relative
        flex
        items-center
        space-x-3
        bg-muted
        border
        hover:border-primary
        p-3
        hover:bg-accent
        rounded-lg
        transition
        cursor-pointer`,
        selected ? "bg-primary" : "bg-muted"
      )}
    >
      <Avatar className=" h-9 w-9 flex-shrink-0 rounded-full bg-primary">
        <AvatarImage src={otherUser.image as string} alt="AV" className="rounded-full" />
        <AvatarFallback>AV</AvatarFallback>
        <AvatarStatus />
      </Avatar>
      <div className="min-w-0 flex-1">
        <div className="focus:outline-none flex flex-col justify-center">
          <div className="flex justify-between items-center mb-1">
            <p className="text-sm font-medium leading-none">{conversation.name || otherUser.name}</p>
            {lastMessage?.createdAt && (
              <p className="text-sm text-muted-foreground">
                {format(new Date(lastMessage.createdAt), 'p')}
              </p>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            {lastMessageText}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConversationBox;
