"use client";

import { Separator } from "@/components/ui/separator";
import useConversation from "@/app/(site)/hooks/useConversation";
import clsx from "clsx";
import { FullConversationType } from "@/lib/types";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MdOutlineGroupAdd } from "react-icons/md";
import ConversationBox from "./conversation_box";
import GroupDialog from "./group_dialog";
import type { User } from "@prisma/client";
import SkeletonConversationBox from "./skeleton_box";
import { useSession } from "next-auth/react";
import { pusherClient } from "@/lib/pusher";
import { find, remove } from "lodash";

interface UserListProps {
  // initialConversations: FullConversationType[];
  list: FullConversationType[] | [];
  type?: string;
  users?: User[];
}

const AsideComponent: React.FC<UserListProps> = ({ list, type, users }) => {
  const [items, setItems] = useState(list);
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const session = useSession();

  const { conversationId, isOpen } = useConversation();

  const pusherKey = useMemo(() => {
    return session.data?.user?.email;
  }, [session.data?.user?.email]);

  useEffect(() => {
    if (!pusherKey){
      return;
    }
    
    const newHandler = (conversation: FullConversationType) => {
      setItems((current) => {
        if (find(current, {id: conversation.id})) {
          return current;
        }
        return [conversation, ...current];
      });
    }

    const updateHandler = (conversation: FullConversationType) => {
      setItems((current) => current.map((currentConversation) => {
        if (currentConversation.id === conversation.id) {
          return {
            ...currentConversation,
            messages: conversation.messages,
          }
        }
        return currentConversation;
      }));
    }

    const removeHandler = (conversation: FullConversationType) => {
      setItems((current) => {
        return [...current.filter((convo) => convo.id !== conversation.id) ]
      });

      if (conversationId === conversation.id) {
        if (list.length > 0) {
          router.push(`/home/conversations/${list[0].id}`);
        }
        else{
          router.push('/home/conversations');
        }
      }
    }

    pusherClient.subscribe(pusherKey);
    pusherClient.bind('conversation:new', newHandler);
    pusherClient.bind('conversation:update', updateHandler);
    pusherClient.bind('conversation:remove', removeHandler);

    return () => {
      pusherClient.unsubscribe(pusherKey);
      pusherClient.unbind('conversation:new', newHandler);
      pusherClient.unbind('conversation:update', updateHandler);
      pusherClient.unbind('conversation:remove', removeHandler);
    }
  },[pusherKey, conversationId, router, list]);

  return (
    <>
      <GroupDialog
        users={users}
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />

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
              <div
                onClick={() => setIsModalOpen(true)}
                className="rounded-full p-2  bg-muted hover:opacity-75 cursor-pointer transition"
              >
                <MdOutlineGroupAdd size={20} />
              </div>
            </div>
            <Separator orientation="horizontal" className="my-5 bg-primary" />
          </div>
          {type === "conversations" &&
            items.length !== 0 &&
            items.map((conversation) => (
              <ConversationBox
                key={conversation.id}
                conversation={conversation}
                selected={conversationId === conversation.id}
              />
            ))}

          {items.length === 0 &&
            Array.from({ length: 3 }).map((_, index) => (
              <SkeletonConversationBox key={index} />
            ))}
        </div>
      </aside>
    </>
  );
};

export default AsideComponent;
