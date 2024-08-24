"use client";
import useConversation from "@/app/(site)/hooks/useConversation";
import { FullMessageType } from "@/lib/types";
import { useEffect, useRef, useState } from "react";
import MessageBox from "./message_box";
import axios from "axios";
import { ScrollArea } from "@/components/ui/scroll-area";

interface BodyProps {
  initialMessages: FullMessageType[];
}
const Body: React.FC<BodyProps> = ({ initialMessages }) => {
  const [messages, setMessages] = useState<FullMessageType[]>(initialMessages);
  const bottomRef = useRef<HTMLDivElement>(null);

  const { conversationId } = useConversation();

  useEffect(() => {
    axios.post(`/api/conversations/${conversationId}/seen`);
  }, [conversationId]);

  return (
    <section className="overflow-y-auto flex-1  w-full m-2">
      <ScrollArea className="w-full h-full rounded-md">
        {messages.map((message, i) => (
          <MessageBox
            isLast={i === messages.length - 1}
            key={message.id}
            message={message}
          />
        ))}
        <div ref={bottomRef} className="pt-24" />
      </ScrollArea>
    </section>
  );
};

export default Body;
