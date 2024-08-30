import getConversation from "@/app/api/actions/getConversationById";
import AsideComponent from "@/app/(site)/home/conversations/components/aside";
import getMessages from "@/app/api/actions/getMessages";
import EmptyState from "@/components/custom/empty";
import getConversations from "@/app/api/actions/getConversations";
import { BodyCustom } from "@/app/(site)/home/components/body";
import ClientSideComponent from "./components/body_drawer";
import getUsers from "@/app/api/actions/getUsers";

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
        <AsideComponent  list={conversations} type="conversations" />
        <section className="h-full flex-1 border rounded-lg bg-card md:flex hidden justify-center items-center">
          <EmptyState />
        </section>
      </BodyCustom>
    );
  }
  return (
    <BodyCustom>
      <AsideComponent list={conversations}  type="conversations" />
      <ClientSideComponent conversation={conversation} initialMessages={messages} />
    </BodyCustom>
  );
};

export default ConversationId;
