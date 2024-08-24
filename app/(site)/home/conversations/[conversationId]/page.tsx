import getConversation from "@/app/api/actions/getConversationById";
import AsideComponent from "@/components/custom/aside";
import getMessages from "@/app/api/actions/getMessages";
import EmptyState from "@/components/custom/empty";
import getConversations from "@/app/api/actions/getConversations";
import Header from "./components/header";
import Body from "./components/body";
import FormComponent from "./components/form";
import { BodyCustom } from "@/components/custom/body";

interface IParams {
  conversationId: string;
}

const ConversationId = async ({ params }: { params: IParams }) => {
  const conversations = await getConversations();
  const conversation = await getConversation(params.conversationId);
  const messages = await getMessages(params.conversationId);

  if (!conversation) {
    return (
      <BodyCustom>
        <AsideComponent initialConversations={conversations} />
        <section className="h-full flex-1 border rounded-lg bg-card md:flex hidden justify-center items-center">
          <EmptyState />
        </section>
      </BodyCustom>
    );
  }
  return (
    <BodyCustom>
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
        <Body initialMessages={messages} />
        <FormComponent />
      </section>
    </BodyCustom>
  );
};

export default ConversationId;
