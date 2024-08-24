"use client";

import { Separator } from "@/components/ui/separator";
import useConversation from "@/app/(site)/hooks/useConversation";
import clsx from "clsx";
import { FullConversationType } from "@/lib/types";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MdOutlineGroupAdd } from "react-icons/md";
import ConversationBox from "./conversation_box";

interface UserListProps {
  // initialConversations: FullConversationType[];
  list: FullConversationType[];
  type: string;
}

const AsideComponent: React.FC<UserListProps> = ({ list, type }) => {
  const [items, setItems] = useState(list);
  const router = useRouter();

  const { conversationId, isOpen } = useConversation();
  return (
    <aside
      className={clsx(
        "h-full p-4  lg:w-80 w-full  rounded-lg  bg-card border block left-0",

        isOpen && conversationId !== ""
          ? "lg:block w-full left-0 hidden "
          : "block w-full left-0",
        isOpen ? "hidden " : "block w-full left-0"
      )}
    >
      <div className="flex flex-col gap-2">
        <div className="flex-col">
          <div className="flex justify-between items-center ">
            <div className='className="scroll-m-20 text-xl font-semibold tracking-tight '>
              Messages
            </div>
            <div className="rounded-full p-2  bg-muted hover:opacity-75 cursor-pointer transition">
              <MdOutlineGroupAdd size={20} />
            </div>
          </div>
          <Separator orientation="horizontal" className="my-5 bg-primary" />
        </div>
        {type === "conversations"  && items.map((conversation) => (
          <ConversationBox
            key={conversation.id}
            conversation={conversation}
            selected={conversationId === conversation.id}
          />
        ))}
      </div>
    </aside>
  );
};

export default AsideComponent;
