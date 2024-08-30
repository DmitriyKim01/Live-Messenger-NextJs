"use client";

import Header from "./header";
import Body from "./body";
import FormComponent from "./form";
import type { Conversation, User } from "@prisma/client";
import { FullMessageType } from "@/lib/types";
import ProfileDrawer from "./profile_drawer";
import { useState } from "react";

interface IConversation {
  conversation: Conversation & {
    users: User[];
  };
  initialMessages: FullMessageType[];
}


const ClientSideComponent: React.FC<IConversation> = ({ conversation, initialMessages}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  return (
    <>
       <section
        className="h-full
                  flex-1 
                  border 
                  rounded-lg
                  bg-card 
                  flex  
                  items-center 
                  flex-col 
                  p-2
                  "
      >
        <Header conversation={conversation}  isDrawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} />
        <Body initialMessages={initialMessages} />
        <FormComponent />
      </section>
      <ProfileDrawer 
         data={conversation}
        isOpen={drawerOpen}
        setOpen={setDrawerOpen}
        onClose={() => {}}
      />
    </>
  )
}

export default ClientSideComponent