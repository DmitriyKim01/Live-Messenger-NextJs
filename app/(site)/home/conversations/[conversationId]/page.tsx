import getConversation from "@/app/api/actions/getConversationById";
import AsideComponent from "@/components/custom/aside";
import getMessages from "@/app/api/actions/getMessages";
import EmptyState from "@/components/custom/empty";
import getConversations from "@/app/api/actions/getConversations";
import Header from "./components/header";
import Body from "./components/body";
import FormComponent from "./components/form";

interface IParams {
  conversationId: string;
}

const ConversationId = async ({ params }: { params: IParams }) => {
  console.log(params.conversationId);
  const conversations = await getConversations();
  const conversation = await getConversation(params.conversationId);
  const messages = await getMessages(params.conversationId);

  if (!conversation) {
    return (
      <section className=" p-2 md:p-5  max-md:rounded-sm border bg-background flex  gap-2 flex-1 w-full h-full">
        <AsideComponent initialConversations={conversations} />
        <section className="h-full flex-1 border rounded-lg bg-card md:flex hidden justify-center items-center">
          <EmptyState />
        </section>
      </section>
    );
  }
  return (
    <section className=" p-2 md:p-5  max-md:rounded-sm  border bg-background flex  gap-2 flex-1 w-full md:h-full h-[50%]">
      <AsideComponent initialConversations={conversations} />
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
        <Header conversation={conversation} />
        <Body initialMessages={messages}/>
        <FormComponent />
      </section>
    </section>
  );
};

export default ConversationId;
